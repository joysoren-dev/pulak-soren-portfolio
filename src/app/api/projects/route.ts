import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";
export const revalidate = 0;
import { isAdminAuthenticated } from "@/lib/auth";
import { dbConnect } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";
import { getPortfolioData } from "@/lib/db/seed";
import { PROJECT_CATEGORIES, type PortfolioProjectDTO } from "@/types/portfolio";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function GET() {
  try {
    const data = await getPortfolioData();
    return NextResponse.json(
      { projects: data.projects, usingDatabase: data.usingDatabase },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("GET /api/projects error:", err);
    return NextResponse.json({ error: "Failed to load projects." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json({ error: "MongoDB is unavailable; project was not saved." }, { status: 503 });
    }

    const body: unknown = await request.json();
    if (!isRecord(body) || typeof body.title !== "string" || !body.title.trim() || typeof body.category !== "string" || !PROJECT_CATEGORIES.includes(body.category as (typeof PROJECT_CATEGORIES)[number])) {
      return NextResponse.json({ error: "A valid title and project category are required." }, { status: 400 });
    }
    for (const field of ["videoUrl", "mockupVideoUrl", "mockupImage", "artworkImage"] as const) {
      if (body[field] !== undefined && typeof body[field] !== "string") {
        return NextResponse.json({ error: `${field} must be a string.` }, { status: 400 });
      }
    }
    if (body.tags !== undefined && (!Array.isArray(body.tags) || body.tags.some((v) => typeof v !== "string"))) {
      return NextResponse.json({ error: "Tags must be an array of strings." }, { status: 400 });
    }
    if (body.deliverables !== undefined && (!Array.isArray(body.deliverables) || body.deliverables.some((v) => typeof v !== "string"))) {
      return NextResponse.json({ error: "Deliverables must be an array of strings." }, { status: 400 });
    }

    const baseSlug = String(body.slug || body.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!baseSlug) return NextResponse.json({ error: "A valid project slug is required." }, { status: 400 });
    const existing = await ProjectModel.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-6)}` : baseSlug;
    const count = await ProjectModel.countDocuments();
    const created = await ProjectModel.create({
      id: typeof body.id === "string" && body.id.trim() ? body.id : `prj-${Date.now()}`,
      slug,
      title: body.title.trim(),
      subtitle: typeof body.subtitle === "string" ? body.subtitle : "Custom Packaging & Visual System",
      category: body.category as (typeof PROJECT_CATEGORIES)[number],
      displayMode: body.displayMode === "visual-item" ? "visual-item" : "case-study",
      featured: body.featured === true,
      order: typeof body.order === "number" && Number.isFinite(body.order) ? body.order : count + 1,
      client: typeof body.client === "string" ? body.client : "Confidential Client",
      year: typeof body.year === "string" ? body.year : "2026",
      role: typeof body.role === "string" ? body.role : "Lead Packaging & Brand Designer",
      tags: Array.isArray(body.tags) ? body.tags : [],
      summary: typeof body.summary === "string" && body.summary ? body.summary : body.title,
      conceptNote: typeof body.conceptNote === "string" ? body.conceptNote : "",
      challenge: typeof body.challenge === "string" ? body.challenge : "",
      solution: typeof body.solution === "string" ? body.solution : "",
      deliverables: Array.isArray(body.deliverables) ? body.deliverables : [],
      printSpecs: isRecord(body.printSpecs) ? body.printSpecs : undefined,
      mockupImage: typeof body.mockupImage === "string" ? body.mockupImage : "",
      artworkImage: typeof body.artworkImage === "string" ? body.artworkImage : "",
      videoUrl: typeof body.videoUrl === "string" ? body.videoUrl : typeof body.mockupVideoUrl === "string" ? body.mockupVideoUrl : "",
      mockupVideoUrl: typeof body.videoUrl === "string" ? body.videoUrl : typeof body.mockupVideoUrl === "string" ? body.mockupVideoUrl : "",
      gallery: Array.isArray(body.gallery) ? body.gallery : [],
      accentColor: typeof body.accentColor === "string" ? body.accentColor : "#F59E0B",
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/cv");
    revalidatePath("/work/[slug]", "page");
    return NextResponse.json({ project: created as PortfolioProjectDTO }, { status: 201 });
  } catch (err) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json({ error: "Failed to create project. Check the supplied values and try again." }, { status: 500 });
  }
}
