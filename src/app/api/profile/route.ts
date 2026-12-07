import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { dbConnect } from "@/lib/db/connect";
import { ProfileModel } from "@/lib/db/models/Profile";
import { getPortfolioData } from "@/lib/db/seed";
import type { ProfileDTO } from "@/types/portfolio";

export async function GET() {
  try {
    const data = await getPortfolioData();
    return NextResponse.json({
      profile: data.profile,
      usingDatabase: data.usingDatabase,
    });
  } catch (err) {
    console.error("GET /api/profile error:", err);
    return NextResponse.json(
      { error: "Failed to load profile." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json(
        {
          error:
            "MONGODB_URI is not configured. Add MONGODB_URI to .env.local to save profile updates.",
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as Partial<ProfileDTO>;
    let existing = await ProfileModel.findOne();
    if (!existing) {
      const seedData = await getPortfolioData();
      existing = await ProfileModel.create({ ...seedData.profile, ...body });
    } else {
      Object.assign(existing, body);
      await existing.save();
    }

    return NextResponse.json({ profile: existing });
  } catch (err) {
    console.error("PUT /api/profile error:", err);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
