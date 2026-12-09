import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { dbConnect } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body: unknown = await request.json();
    const orderedIds =
      typeof body === "object" && body !== null && !Array.isArray(body)
        ? (body as { orderedIds?: unknown }).orderedIds
        : undefined;
    if (!Array.isArray(orderedIds) || orderedIds.some((id) => typeof id !== "string") || new Set(orderedIds).size !== orderedIds.length) {
      return NextResponse.json({ error: "orderedIds must be an array of unique project IDs." }, { status: 400 });
    }

    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json({ error: "MongoDB is unavailable; project order was not saved." }, { status: 503 });
    }

    const projects = await ProjectModel.find({ id: { $in: orderedIds } }).select({ id: 1 }).lean();
    if (projects.length !== orderedIds.length) {
      return NextResponse.json({ error: "One or more projects were not found; order was not changed." }, { status: 404 });
    }

    const result = await ProjectModel.bulkWrite(
      orderedIds.map((id, index) => ({
        updateOne: { filter: { id }, update: { $set: { order: index + 1 } } },
      }))
    );
    if (result.matchedCount !== orderedIds.length) {
      return NextResponse.json({ error: "Could not update every project order." }, { status: 500 });
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/cv");
    revalidatePath("/work/[slug]", "page");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/projects/reorder error:", err);
    return NextResponse.json({ error: "Failed to reorder projects." }, { status: 500 });
  }
}
