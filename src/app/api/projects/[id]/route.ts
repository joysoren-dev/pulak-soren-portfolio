import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";
export const revalidate = 0;
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteCloudinaryAssetByUrl } from "@/lib/cloudinary";
import { dbConnect } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";
import { PROJECT_CATEGORIES, type PortfolioProjectDTO } from "@/types/portfolio";

const MUTABLE_PROJECT_FIELDS = [
  "slug", "title", "subtitle", "category", "displayMode", "featured", "order",
  "client", "year", "role", "tags", "summary", "conceptNote", "challenge",
  "solution", "deliverables", "printSpecs", "mockupImage", "artworkImage",
  "videoUrl", "mockupVideoUrl", "gallery", "accentColor",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function invalidProjectField(field: string, value: unknown): boolean {
  switch (field) {
    case "slug": case "title": case "subtitle": case "client": case "year": case "role":
    case "summary": case "conceptNote": case "challenge": case "solution":
    case "mockupImage": case "artworkImage": case "videoUrl": case "mockupVideoUrl": case "accentColor":
      return typeof value !== "string";
    case "category":
      return typeof value !== "string" || !PROJECT_CATEGORIES.includes(value as (typeof PROJECT_CATEGORIES)[number]);
    case "displayMode":
      return value !== "case-study" && value !== "visual-item";
    case "featured":
      return typeof value !== "boolean";
    case "order":
      return typeof value !== "number" || !Number.isFinite(value);
    case "tags": case "deliverables":
      return !Array.isArray(value) || value.some((item) => typeof item !== "string");
    case "gallery":
      return !Array.isArray(value) || value.some((item) => !isRecord(item));
    case "printSpecs":
      return value !== undefined && value !== null && !isRecord(value);
    default:
      return false;
  }
}

function collectProjectMediaUrls(project: {
  mockupImage?: string;
  artworkImage?: string;
  videoUrl?: string;
  mockupVideoUrl?: string;
  gallery?: Array<{ src?: string }>;
}): string[] {
  const urls: string[] = [];
  for (const val of [
    project.mockupImage,
    project.artworkImage,
    project.videoUrl,
    project.mockupVideoUrl,
  ]) {
    if (typeof val === "string" && val.trim()) urls.push(val.trim());
  }
  if (Array.isArray(project.gallery)) {
    for (const frame of project.gallery) {
      if (typeof frame?.src === "string" && frame.src.trim()) {
        urls.push(frame.src.trim());
      }
    }
  }
  return Array.from(new Set(urls));
}

function revalidatePortfolio() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/cv");
  revalidatePath("/work/[slug]", "page");
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw: unknown = await request.json();
    if (!isRecord(raw)) {
      return NextResponse.json({ error: "Expected a project object." }, { status: 400 });
    }
    const entries = Object.entries(raw).filter(([key]) =>
      (MUTABLE_PROJECT_FIELDS as readonly string[]).includes(key)
    );
    if (entries.length === 0 || entries.some(([key, value]) => invalidProjectField(key, value))) {
      return NextResponse.json({ error: "Project update contains no editable fields or has invalid values." }, { status: 400 });
    }
    const updates = Object.fromEntries(entries) as Partial<PortfolioProjectDTO>;
    if (typeof updates.videoUrl === "string") updates.mockupVideoUrl = updates.videoUrl;
    else if (typeof updates.mockupVideoUrl === "string") updates.videoUrl = updates.mockupVideoUrl;
    if (typeof updates.mockupImage === "string") updates.mockupImage = updates.mockupImage.trim();
    if (typeof updates.artworkImage === "string") updates.artworkImage = updates.artworkImage.trim();
    if (typeof updates.title === "string" && !updates.title.trim()) {
      return NextResponse.json({ error: "Title cannot be empty." }, { status: 400 });
    }
    if (typeof updates.slug === "string") {
      updates.slug = updates.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (!updates.slug) return NextResponse.json({ error: "Slug cannot be empty." }, { status: 400 });
    }

    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json({ error: "MongoDB is unavailable; project changes were not saved." }, { status: 503 });
    }

    const { id } = await context.params;
    const existing = await ProjectModel.findOne({ $or: [{ id }, { slug: id }] });
    if (!existing) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    const previousUrls = collectProjectMediaUrls(existing);

    const updated = await ProjectModel.findOneAndUpdate(
      { $or: [{ id }, { slug: id }] },
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!updated) return NextResponse.json({ error: "Project not found." }, { status: 404 });

    const retainedUrls = new Set(collectProjectMediaUrls(updated));
    const removedUrls = previousUrls.filter((u) => !retainedUrls.has(u));
    if (removedUrls.length > 0) {
      await Promise.allSettled(removedUrls.map((u) => deleteCloudinaryAssetByUrl(u)));
    }

    revalidatePortfolio();
    return NextResponse.json(
      { project: updated },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("PATCH /api/projects/[id] error:", err);
    return NextResponse.json({ error: "Failed to update project. Check the supplied values and try again." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json({ error: "MongoDB is unavailable; project was not deleted." }, { status: 503 });
    }
    const { id } = await context.params;
    const deleted = await ProjectModel.findOneAndDelete({ $or: [{ id }, { slug: id }] });
    if (!deleted) return NextResponse.json({ error: "Project not found." }, { status: 404 });

    const deletedUrls = collectProjectMediaUrls(deleted);
    if (deletedUrls.length > 0) {
      await Promise.allSettled(deletedUrls.map((u) => deleteCloudinaryAssetByUrl(u)));
    }

    revalidatePortfolio();
    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("DELETE /api/projects/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete project." }, { status: 500 });
  }
}
