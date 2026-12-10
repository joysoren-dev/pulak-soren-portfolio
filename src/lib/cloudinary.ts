import { createHash } from "node:crypto";
import path from "node:path";

export const CLOUDINARY_FOLDER = "pulak-soren-portfolio";

export type CloudinaryResourceType = "image" | "video" | "raw";

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

export function getCloudinaryConfig(): CloudinaryConfig | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim() ?? "";
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() ?? "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() ?? "";
  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

function signCloudinaryParams(
  params: Record<string, string>,
  apiSecret: string
): string {
  const canonical = Object.entries(params)
    .filter(([, value]) => value !== "")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");

  return createHash("sha1").update(`${canonical}${apiSecret}`).digest("hex");
}

function sanitizeBaseName(originalName: string): string {
  const parsed = path.parse(originalName);
  const cleaned = parsed.name
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return cleaned || "asset";
}

export async function uploadToCloudinary(
  file: File,
  mime: string,
  config: CloudinaryConfig
): Promise<{
  url: string;
  publicId: string;
  resourceType: CloudinaryResourceType;
}> {
  const resourceType: CloudinaryResourceType = mime.startsWith("video/")
    ? "video"
    : mime === "application/pdf"
      ? "raw"
      : "image";

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const baseName = sanitizeBaseName(file.name);
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  // Raw assets keep the file extension in public_id so browsers receive .pdf URLs.
  const publicIdName =
    resourceType === "raw"
      ? `${uniqueSuffix}-${baseName}.pdf`
      : `${uniqueSuffix}-${baseName}`;

  const signature = signCloudinaryParams(
    {
      folder: CLOUDINARY_FOLDER,
      public_id: publicIdName,
      timestamp,
    },
    config.apiSecret
  );

  const cloudForm = new FormData();
  cloudForm.append("file", file);
  cloudForm.append("api_key", config.apiKey);
  cloudForm.append("folder", CLOUDINARY_FOLDER);
  cloudForm.append("public_id", publicIdName);
  cloudForm.append("timestamp", timestamp);
  cloudForm.append("signature", signature);

  const uploadRes = await fetch(
    `https://api.cloudinary.com/v1_1/${config.cloudName}/${resourceType}/upload`,
    { method: "POST", body: cloudForm }
  );

  const data = (await uploadRes.json().catch(() => ({}))) as {
    secure_url?: string;
    public_id?: string;
    error?: { message?: string };
  };

  if (!uploadRes.ok || !data.secure_url) {
    throw new Error(
      data.error?.message ||
        `Cloudinary upload failed (HTTP ${uploadRes.status}). Check your credentials and try again.`
    );
  }

  return {
    url: data.secure_url,
    publicId: data.public_id ?? `${CLOUDINARY_FOLDER}/${publicIdName}`,
    resourceType,
  };
}

export function parseCloudinaryAssetFromUrl(
  rawUrl: string,
  expectedCloudName: string
): { resourceType: CloudinaryResourceType; publicId: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (!parsed.hostname.toLowerCase().endsWith("cloudinary.com")) {
    return null;
  }

  const segments = parsed.pathname.split("/").filter(Boolean);
  if (segments.length < 4) return null;

  const [cloudName, resourceType, deliveryType, ...rest] = segments;
  if (
    cloudName !== expectedCloudName ||
    deliveryType !== "upload" ||
    (resourceType !== "image" &&
      resourceType !== "video" &&
      resourceType !== "raw")
  ) {
    return null;
  }

  const versionIndex = rest.findIndex((seg) => /^v\d+$/.test(seg));
  const assetSegments = versionIndex !== -1 ? rest.slice(versionIndex + 1) : rest;
  if (assetSegments.length === 0) return null;

  const decodedPath = decodeURIComponent(assetSegments.join("/"));
  if (!decodedPath.startsWith(`${CLOUDINARY_FOLDER}/`)) {
    return null;
  }

  const publicId =
    resourceType === "raw"
      ? decodedPath
      : decodedPath.replace(/\.[^./]+$/, "");

  if (!publicId) return null;
  return { resourceType, publicId };
}

export async function deleteCloudinaryAssetByUrl(rawUrl: string): Promise<{
  deleted: boolean;
  reason?: string;
}> {
  const config = getCloudinaryConfig();
  if (!config) {
    return { deleted: false, reason: "cloudinary-not-configured" };
  }

  const parsed = parseCloudinaryAssetFromUrl(rawUrl, config.cloudName);
  if (!parsed) {
    return { deleted: false, reason: "not-a-managed-cloudinary-url" };
  }

  try {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = signCloudinaryParams(
      {
        invalidate: "true",
        public_id: parsed.publicId,
        timestamp,
      },
      config.apiSecret
    );

    const formData = new FormData();
    formData.append("public_id", parsed.publicId);
    formData.append("invalidate", "true");
    formData.append("api_key", config.apiKey);
    formData.append("timestamp", timestamp);
    formData.append("signature", signature);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudName}/${parsed.resourceType}/destroy`,
      { method: "POST", body: formData }
    );

    const payload = (await res.json().catch(() => ({}))) as {
      result?: string;
      error?: { message?: string };
    };

    if (!res.ok) {
      console.warn(
        "Cloudinary destroy non-OK response:",
        res.status,
        payload.error?.message
      );
      return { deleted: false, reason: payload.error?.message ?? "destroy-failed" };
    }

    return {
      deleted: payload.result === "ok" || payload.result === "not found",
      reason: payload.result,
    };
  } catch (err) {
    console.warn("Cloudinary destroy skipped due to error:", err);
    return { deleted: false, reason: "network-error" };
  }
}
