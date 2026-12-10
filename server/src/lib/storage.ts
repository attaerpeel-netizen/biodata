import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";
import { env } from "../env";

const MIME_EXTENSIONS: Record<string, string> = {
  "image/webp": ".webp",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

export function extensionForMimeType(mimeType: string): string | undefined {
  return MIME_EXTENSIONS[mimeType];
}

export function blobStorageEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export function createImageFilename(extension: string): string {
  return `${Date.now()}-${randomUUID()}${extension}`;
}

/**
 * Menyimpan gambar ke Vercel Blob saat BLOB_READ_WRITE_TOKEN tersedia
 * (produksi), atau ke disk lokal saat pengembangan.
 */
export async function storeImage(
  filename: string,
  buffer: Buffer,
  contentType: string,
): Promise<string> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (token) {
    const blob = await put(filename, buffer, {
      access: "public",
      contentType,
      token,
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return blob.url;
  }

  await fs.mkdir(env.uploadDir, { recursive: true });
  await fs.writeFile(path.join(env.uploadDir, path.basename(filename)), buffer);
  return `/uploads/${encodeURIComponent(path.basename(filename))}`;
}

export async function removeStoredImage(file: {
  filename: string;
  url: string;
}): Promise<void> {
  if (/^https?:\/\//i.test(file.url)) {
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) return;
    await del(file.url, { token });
    return;
  }

  try {
    await fs.unlink(path.join(env.uploadDir, path.basename(file.filename)));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}
