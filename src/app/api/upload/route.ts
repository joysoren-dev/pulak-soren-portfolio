import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { isAdminAuthenticated } from "@/lib/auth";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No file uploaded." },
        { status: 400 }
      );
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    const isVideo =
      file.type.startsWith("video/") ||
      file.name.toLowerCase().endsWith(".mp4");
    const isPdf = file.type === "application/pdf";

    // 1. Upload to Cloudinary if credentials are configured (production & Vercel ready)
    if (cloudName && apiKey && apiSecret) {
      const timestamp = Math.floor(Date.now() / 1000).toString();
      const folder = "pulak-soren-portfolio";
      const signatureBase = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
      const signature = createHash("sha1").update(signatureBase).digest("hex");

      const cloudForm = new FormData();
      cloudForm.append("file", file);
      cloudForm.append("api_key", apiKey);
      cloudForm.append("timestamp", timestamp);
      cloudForm.append("folder", folder);
      cloudForm.append("signature", signature);

      const resourceType = isVideo ? "video" : isPdf ? "raw" : "auto";
      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
        {
          method: "POST",
          body: cloudForm,
        }
      );

      if (!uploadRes.ok) {
        const errText = await uploadRes.text();
        return NextResponse.json(
          { error: `Cloudinary upload failed: ${errText}` },
          { status: 502 }
        );
      }

      const data = (await uploadRes.json()) as { secure_url: string };
      return NextResponse.json({ url: data.secure_url, provider: "cloudinary" });
    }

    // 2. On serverless platforms (e.g. Vercel) filesystem is read-only — fail safely with clear guidance
    if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
      try {
        const testDir = path.join(process.cwd(), "public", "uploads");
        await fs.mkdir(testDir, { recursive: true });
      } catch {
        return NextResponse.json(
          {
            error:
              "Cloudinary credentials are required for file uploads on Vercel/serverless environments. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET, or paste a hosted media URL directly.",
          },
          { status: 503 }
        );
      }
    }

    // 3. Local filesystem fallback for local development
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filename = `${Date.now()}-${safeName}`;
    await fs.writeFile(path.join(uploadDir, filename), buffer);

    return NextResponse.json({
      url: `/uploads/${filename}`,
      provider: "local-fallback",
    });
  } catch (err) {
    console.error("POST /api/upload error:", err);
    return NextResponse.json(
      { error: "File upload failed." },
      { status: 500 }
    );
  }
}
