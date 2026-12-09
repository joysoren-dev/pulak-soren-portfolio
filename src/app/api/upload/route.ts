import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { isAdminAuthenticated } from "@/lib/auth";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_PDF_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;

function isAllowedFile(bytes: Uint8Array, mime: string, extension: string): boolean {
  const startsWith = (...signature: number[]) => signature.every((byte, index) => bytes[index] === byte);
  switch (mime) {
    case "image/jpeg": return [".jpg", ".jpeg"].includes(extension) && startsWith(0xff, 0xd8, 0xff);
    case "image/png": return extension === ".png" && startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
    case "image/gif": return extension === ".gif" && (startsWith(0x47, 0x49, 0x46, 0x38, 0x37, 0x61) || startsWith(0x47, 0x49, 0x46, 0x38, 0x39, 0x61));
    case "image/webp": return extension === ".webp" && startsWith(0x52, 0x49, 0x46, 0x46) && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
    case "image/avif": return extension === ".avif" && String.fromCharCode(...bytes.slice(4, 12)).includes("ftypavif");
    case "application/pdf": return extension === ".pdf" && startsWith(0x25, 0x50, 0x44, 0x46, 0x2d);
    case "video/mp4": return extension === ".mp4" && String.fromCharCode(...bytes.slice(4, 8)) === "ftyp";
    default: return false;
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    const extension = path.extname(file.name).toLowerCase();
    const isImage = file.type.startsWith("image/");
    const maxBytes = file.type === "application/pdf" ? MAX_PDF_BYTES : file.type === "video/mp4" ? MAX_VIDEO_BYTES : isImage ? MAX_IMAGE_BYTES : 0;
    if (!maxBytes || !isAllowedFile(new Uint8Array(await file.slice(0, 16).arrayBuffer()), file.type, extension)) {
      return NextResponse.json({ error: "Unsupported or mismatched file type. Upload a valid JPG, PNG, GIF, WebP, AVIF, PDF, or MP4 file." }, { status: 400 });
    }
    if (file.size === 0) return NextResponse.json({ error: "The uploaded file is empty." }, { status: 400 });
    if (file.size > maxBytes) {
      return NextResponse.json({ error: `File is too large. Maximum size is ${Math.floor(maxBytes / 1024 / 1024)} MB for this file type.` }, { status: 413 });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    const cloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret);

    if ((process.env.VERCEL === "1" || process.env.NODE_ENV === "production") && !cloudinaryConfigured) {
      return NextResponse.json({ error: "Durable uploads require CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in production. Paste a hosted media URL or configure Cloudinary." }, { status: 503 });
    }

    if (cloudinaryConfigured) {
      const timestamp = Math.floor(Date.now() / 1000).toString();
      const folder = "pulak-soren-portfolio";
      const signatureBase = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
      const signature = createHash("sha1").update(signatureBase).digest("hex");
      const cloudForm = new FormData();
      cloudForm.append("file", file);
      cloudForm.append("api_key", apiKey!);
      cloudForm.append("timestamp", timestamp);
      cloudForm.append("folder", folder);
      cloudForm.append("signature", signature);

      const resourceType = file.type.startsWith("video/") ? "video" : file.type === "application/pdf" ? "raw" : "image";
      const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, { method: "POST", body: cloudForm });
      if (!uploadRes.ok) {
        console.error("Cloudinary upload failed with status", uploadRes.status);
        return NextResponse.json({ error: "Cloudinary upload failed. Check its configuration and try again." }, { status: 502 });
      }
      const data = (await uploadRes.json()) as { secure_url?: string };
      if (!data.secure_url) return NextResponse.json({ error: "Cloudinary did not return a file URL." }, { status: 502 });
      return NextResponse.json({ url: data.secure_url, provider: "cloudinary" });
    }

    // Persistent local files are permitted only for development; production/serverless was rejected above.
    const safeName = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, "_");
    const filename = `${Date.now()}-${safeName}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, filename), Buffer.from(await file.arrayBuffer()), { flag: "wx" });
    return NextResponse.json({ url: `/uploads/${filename}`, provider: "local-fallback" });
  } catch (err) {
    console.error("POST /api/upload error:", err);
    return NextResponse.json({ error: "File upload failed." }, { status: 500 });
  }
}
