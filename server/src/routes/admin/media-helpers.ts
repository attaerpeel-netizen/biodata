import { prisma } from "../../db";
import { AppError } from "../../lib/errors";

export async function assertMediaExists(mediaIds: string[]): Promise<void> {
  const unique = [...new Set(mediaIds)];
  if (unique.length === 0) return;
  const count = await prisma.media.count({ where: { id: { in: unique } } });
  if (count !== unique.length) {
    throw new AppError(422, "INVALID_MEDIA", "Salah satu media tidak ditemukan", {
      images: "Media tidak ditemukan",
    });
  }
}

export function dedupeImages<T extends { mediaId: string }>(images: T[]): T[] {
  const seen = new Set<string>();
  return images.filter((image) => {
    if (seen.has(image.mediaId)) return false;
    seen.add(image.mediaId);
    return true;
  });
}
