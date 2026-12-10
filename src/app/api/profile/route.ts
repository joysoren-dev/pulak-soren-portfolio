import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";
export const revalidate = 0;
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteCloudinaryAssetByUrl } from "@/lib/cloudinary";
import { dbConnect } from "@/lib/db/connect";
import { ProfileModel } from "@/lib/db/models/Profile";
import { DEFAULT_PROFILE_SEED } from "@/lib/db/seed";

const PROFILE_FIELDS = [
  "name", "title", "tagline", "experienceYears", "location", "availability", "bio",
  "portraitUrl", "whatsapp", "email", "cvUrl", "educationInstitution", "educationDegree",
  "socials", "skills", "services",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validProfileField(field: string, value: unknown): boolean {
  if (field === "portraitUrl" || field === "cvUrl") {
    return value === null || typeof value === "string";
  }
  if (["name", "title", "tagline", "location", "availability", "bio", "whatsapp", "email", "educationInstitution", "educationDegree"].includes(field)) {
    return typeof value === "string";
  }
  if (field === "experienceYears") return typeof value === "number" && Number.isFinite(value) && value >= 0;
  if (field === "socials") return isRecord(value) && ["linkedin", "behance", "facebook", "instagram"].every((key) => typeof value[key] === "string");
  if (field === "skills") return Array.isArray(value) && value.every((item) => isRecord(item) && typeof item.id === "string" && typeof item.name === "string" && ["software", "craft"].includes(String(item.category)) && typeof item.level === "number" && Number.isFinite(item.level) && item.level >= 0 && item.level <= 100 && typeof item.note === "string");
  if (field === "services") return Array.isArray(value) && value.every((item) => isRecord(item) && typeof item.id === "string" && typeof item.title === "string" && typeof item.subtitle === "string" && typeof item.description === "string" && Array.isArray(item.deliverables) && item.deliverables.every((entry) => typeof entry === "string") && ["amber", "cyan", "coral"].includes(String(item.accent)));
  return false;
}

export async function GET() {
  try {
    const data = await import("@/lib/db/seed").then(({ getPortfolioData }) => getPortfolioData());
    return NextResponse.json(
      { profile: data.profile, usingDatabase: data.usingDatabase },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("GET /api/profile error:", err);
    return NextResponse.json({ error: "Failed to load profile." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw: unknown = await request.json();
    if (!isRecord(raw)) return NextResponse.json({ error: "Expected a profile object." }, { status: 400 });
    const updates = Object.fromEntries(
      Object.entries(raw).filter(([field]) => (PROFILE_FIELDS as readonly string[]).includes(field))
    );
    if (!Object.keys(updates).length || Object.entries(updates).some(([field, value]) => !validProfileField(field, value))) {
      return NextResponse.json({ error: "Profile update has no editable fields or contains invalid values." }, { status: 400 });
    }

    const normalizedUpdates = Object.fromEntries(
      Object.entries(updates).map(([field, value]) => [
        field,
        (field === "portraitUrl" || field === "cvUrl")
          ? typeof value === "string"
            ? value.trim()
            : ""
          : value,
      ])
    );

    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json({ error: "MongoDB is unavailable; profile changes were not saved." }, { status: 503 });
    }

    let existing = await ProfileModel.findOne();
    const previousMedia = existing
      ? [existing.portraitUrl, existing.cvUrl].filter(
          (u): u is string => Boolean(u && u.trim())
        )
      : [];

    if (!existing) existing = new ProfileModel({ ...DEFAULT_PROFILE_SEED, ...normalizedUpdates });
    else Object.assign(existing, normalizedUpdates);
    await existing.save();

    const retainedMedia = new Set(
      [existing.portraitUrl, existing.cvUrl].filter(
        (u): u is string => Boolean(u && u.trim())
      )
    );
    const removedUrls = previousMedia.filter((u) => !retainedMedia.has(u));
    if (removedUrls.length > 0) {
      await Promise.allSettled(removedUrls.map((u) => deleteCloudinaryAssetByUrl(u)));
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/cv");
    revalidatePath("/work/[slug]", "page");
    return NextResponse.json(
      { profile: existing.toObject() },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("PUT /api/profile error:", err);
    return NextResponse.json({ error: "Failed to update profile. Check the supplied values and try again." }, { status: 500 });
  }
}
