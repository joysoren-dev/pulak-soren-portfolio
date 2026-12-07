import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { dbConnect } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json(
        { error: "MONGODB_URI is not configured." },
        { status: 503 }
      );
    }

    const body = (await request.json()) as { orderedIds?: string[] };
    const orderedIds = body.orderedIds ?? [];

    await Promise.all(
      orderedIds.map((id, index) =>
        ProjectModel.updateOne({ id }, { $set: { order: index + 1 } })
      )
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/projects/reorder error:", err);
    return NextResponse.json(
      { error: "Failed to reorder projects." },
      { status: 500 }
    );
  }
}
