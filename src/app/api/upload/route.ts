import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteCloudinaryAssetByUrl,
  getCloudinaryConfig,
  uploadToCloudinary,
} from "@/lib/cloudinary";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_PDF_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;

function normalizeMime(rawMime: string, extension: string): string {
  const lowered = rawMime.toLowerCase().trim();
  if (lowered === "image/jpg" || lowered === "image/pjpeg") return "image/jpeg";
  if (lowered === "image/x-png") return "image/png";
  if (!lowered || lowered === "application/octet-stream") {
    if (extension === ".jpg" || extension === ".jpeg") return "image/jpeg";
    if (extension === ".png") return "image/png";
    if (extension === ".gif") return "image/gif";
    if (extension === ".webp") return "image/webp";
    if (extension === ".avif") return "image/avif";
    if (extension === ".svg") return "image/svg+xml";
    if (extension === ".pdf") return "application/pdf";
    if (extension === ".mp4") return "video/mp4";
  }
  return lowered;
}

function isSafeSvg(text: string): boolean {
  const lowered = text.toLowerCase();
  if (!lowered.includes("<svg")) return false;
  if (/<script[\s>]/i.test(text)) return false;
  if (/\son[a-z]+\s*=/i.test(text)) return false;
  if (/javascript:/i.test(text)) return false;
  return true;
}

function isAllowedFile(bytes: Uint8Array, mime: string, extension: string): boolean {
  const startsWith = (...signature: number[]) => signature.every((byte, index) => bytes[index] === byte);
  switch (mime) {
    case "image/jpeg": return [".jpg", ".jpeg"].includes(extension) && startsWith(0xff, 0xd8, 0xff);
    case "image/png": return extension === ".png" && startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
    case "image/gif": return extension === ".gif" && (startsWith(0x47, 0x49, 0x46, 0x38, 0x37, 0x61) || startsWith(0x47, 0x49, 0x46, 0x38, 0x39, 0x61));
    case "image/webp": return extension === ".webp" && startsWith(0x52, 0x49, 0x46, 0x46) && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
    case "image/avif": return extension === ".avif" && String.fromCharCode(...bytes.slice(4, 12)).includes("ftypavif");
    case "image/svg+xml": return extension === ".svg";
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
    const mime = normalizeMime(file.type || "", extension);
    const isImage = mime.startsWith("image/");
    const maxBytes = mime === "application/pdf" ? MAX_PDF_BYTES : mime === "video/mp4" ? MAX_VIDEO_BYTES : isImage ? MAX_IMAGE_BYTES : 0;
    if (!maxBytes || !isAllowedFile(new Uint8Array(await file.slice(0, 16).arrayBuffer()), mime, extension)) {
      return NextResponse.json({ error: "Unsupported or mismatched file type. Upload a valid JPG, PNG, GIF, WebP, AVIF, SVG, PDF, or MP4 file." }, { status: 400 });
    }
    if (file.size === 0) return NextResponse.json({ error: "The uploaded file is empty." }, { status: 400 });
    if (file.size > maxBytes) {
      return NextResponse.json({ error: `File is too large. Maximum size is ${Math.floor(maxBytes / 1024 / 1024)} MB for this file type.` }, { status: 413 });
    }
    if (mime === "image/svg+xml" && !isSafeSvg(await file.text())) {
      return NextResponse.json({ error: "SVG failed safety validation (disallowed scripts or attributes)." }, { status: 400 });
    }

    const cloudinaryConfig = getCloudinaryConfig();

    if ((process.env.VERCEL === "1" || process.env.NODE_ENV === "production") && !cloudinaryConfig) {
      return NextResponse.json({ error: "Durable uploads require CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in production. Paste a hosted media URL or configure Cloudinary." }, { status: 503 });
    }

    if (cloudinaryConfig) {
      try {
        const uploaded = await uploadToCloudinary(file, mime, cloudinaryConfig);
        return NextResponse.json(
          {
            url: uploaded.url,
            publicId: uploaded.publicId,
            resourceType: uploaded.resourceType,
            provider: "cloudinary",
          },
          { headers: { "Cache-Control": "no-store, max-age=0" } }
        );
      } catch (cloudErr) {
        const message =
          cloudErr instanceof Error
            ? cloudErr.message
            : "Cloudinary upload failed.";
        console.error("POST /api/upload Cloudinary error:", message);
        return NextResponse.json(
          { error: message },
          { status: 502, headers: { "Cache-Control": "no-store, max-age=0" } }
        );
      }
    }

    // Persistent local files are permitted only for development; production/serverless was rejected above.
    const safeName = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, "_");
    const filename = `${Date.now()}-${safeName}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    try {
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, filename), Buffer.from(await file.arrayBuffer()), { flag: "wx" });
    } catch (writeErr) {
      console.error("Local upload write failed:", writeErr);
      return NextResponse.json(
        { error: "Failed to write uploaded file to public/uploads." },
        { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
    return NextResponse.json(
      { url: `/uploads/${filename}`, provider: "local-fallback" },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("POST /api/upload error:", err);
    return NextResponse.json(
      { error: "File upload failed." },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as { url?: unknown };
    const url = typeof body.url === "string" ? body.url.trim() : "";
    if (!url) {
      return NextResponse.json(
        { error: "Expected a media url to delete." },
        { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }

    const result = await deleteCloudinaryAssetByUrl(url);
    return NextResponse.json(
      { ok: true, cloudinary: result },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("DELETE /api/upload error:", err);
    return NextResponse.json(
      { error: "Failed to process media removal." },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}
