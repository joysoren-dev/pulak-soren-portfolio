import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { dbConnect } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";
import type { PortfolioProjectDTO } from "@/types/portfolio";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

    const { id } = await context.params;
    const body = (await request.json()) as Partial<PortfolioProjectDTO>;

    const updated = await ProjectModel.findOneAndUpdate(
      { $or: [{ id }, { slug: id }] },
      { $set: body },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    return NextResponse.json({ project: updated });
  } catch (err) {
    console.error("PATCH /api/projects/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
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
      return NextResponse.json(
        { error: "MONGODB_URI is not configured." },
        { status: 503 }
      );
    }

    const { id } = await context.params;
    const deleted = await ProjectModel.findOneAndDelete({
      $or: [{ id }, { slug: id }],
    });

    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/projects/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    );
  }
}
