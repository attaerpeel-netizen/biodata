import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import multer from "multer";
import { imageSize } from "image-size";
import { env } from "../env";
import { AppError } from "./errors";

const MIME_EXTENSIONS: Record<string, string> = {
  "image/webp": ".webp",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.maxUploadBytes, files: 1 },
}).single("file");

export interface SavedImage {
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  width: number;
  height: number;
  url: string;
}

export async function saveUploadedImage(file: Express.Multer.File): Promise<SavedImage> {
  const extension = MIME_EXTENSIONS[file.mimetype];
  if (!extension) {
    throw new AppError(
      415,
      "UNSUPPORTED_MEDIA",
      "Format gambar harus WebP, JPEG, PNG, GIF, atau AVIF",
    );
  }

  let width: number;
  let height: number;
  try {
    const dimensions = imageSize(file.buffer);
    if (!dimensions.width || !dimensions.height) throw new Error("missing dimensions");
    width = dimensions.width;
    height = dimensions.height;
  } catch {
    throw new AppError(400, "INVALID_IMAGE", "File bukan gambar yang valid");
  }

  await fs.mkdir(env.uploadDir, { recursive: true });
  const filename = `${Date.now()}-${randomUUID()}${extension}`;
  await fs.writeFile(path.join(env.uploadDir, filename), file.buffer);

  return {
    filename,
    originalName: file.originalname.slice(0, 255),
    mimeType: file.mimetype,
    size: file.size,
    width,
    height,
    url: `/uploads/${filename}`,
  };
}

export async function removeUploadedFile(filename: string): Promise<void> {
  try {
    await fs.unlink(path.join(env.uploadDir, path.basename(filename)));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}
