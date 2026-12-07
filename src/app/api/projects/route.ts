import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { dbConnect } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";
import { getPortfolioData } from "@/lib/db/seed";
import type { PortfolioProjectDTO } from "@/types/portfolio";

export async function GET() {
  try {
    const data = await getPortfolioData();
    return NextResponse.json({
      projects: data.projects,
      usingDatabase: data.usingDatabase,
    });
  } catch (err) {
    console.error("GET /api/projects error:", err);
    return NextResponse.json(
      { error: "Failed to load projects." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json(
        {
          error:
            "MONGODB_URI is not configured or unreachable. Set MONGODB_URI in .env.local to persist edits.",
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as Partial<PortfolioProjectDTO>;
    if (!body.title || !body.category) {
      return NextResponse.json(
        { error: "Title and category are required." },
        { status: 400 }
      );
    }

    const baseSlug = (body.slug || body.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const existing = await ProjectModel.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const count = await ProjectModel.countDocuments();
    const created = await ProjectModel.create({
      id: body.id || `prj-${Date.now()}`,
      slug,
      title: body.title,
      subtitle: body.subtitle || "Custom Packaging & Visual System",
      category: body.category,
      displayMode: body.displayMode || "case-study",
      featured: Boolean(body.featured),
      order: typeof body.order === "number" ? body.order : count + 1,
      client: body.client || "Confidential Client",
      year: body.year || "2026",
      role: body.role || "Lead Packaging & Brand Designer",
      tags: Array.isArray(body.tags) ? body.tags : [],
      summary: body.summary || body.subtitle || body.title,
      conceptNote: body.conceptNote || "",
      challenge: body.challenge || "",
      solution: body.solution || "",
      deliverables: Array.isArray(body.deliverables) ? body.deliverables : [],
      printSpecs: body.printSpecs,
      mockupImage: body.mockupImage || "/artworks/aroma-gold-mockup.svg",
      artworkImage: body.artworkImage || "/artworks/aroma-gold-artwork.svg",
      gallery: body.gallery || [],
      accentColor: body.accentColor || "#F59E0B",
    });

    return NextResponse.json({ project: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
