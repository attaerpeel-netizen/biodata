import type { Certificate, Media, Project, ProjectImage } from "@prisma/client";
import { parseTechStack } from "./validate";

export interface PublicImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export function imageFromMedia(media: Media, alt?: string | null): PublicImage {
  return {
    url: media.url,
    alt: alt ?? media.alt ?? "",
    width: media.width ?? 1000,
    height: media.height ?? 600,
  };
}

type ProjectWithImages = Project & {
  images: (ProjectImage & { media: Media })[];
};

export function publicProject(project: ProjectWithImages) {
  return {
    id: project.id,
    slug: project.slug,
    nama: project.nama,
    deskripsi: project.deskripsi,
    techStack: parseTechStack(project.techStack),
    demoUrl: project.demoUrl,
    githubUrl: project.githubUrl,
    published: project.published,
    sortOrder: project.sortOrder,
    updatedAt: project.updatedAt,
    gambar: project.images.map((image) => ({
      id: image.id,
      url: image.media.url,
      alt: image.alt || image.media.alt,
      width: image.width ?? image.media.width ?? 1000,
      height: image.height ?? image.media.height ?? 600,
    })),
  };
}

export function adminProject(project: ProjectWithImages) {
  return {
    ...publicProject(project),
    techStack: parseTechStack(project.techStack),
    images: project.images.map((image) => ({
      id: image.id,
      mediaId: image.mediaId,
      url: image.media.url,
      alt: image.alt,
      width: image.width ?? image.media.width,
      height: image.height ?? image.media.height,
      sortOrder: image.sortOrder,
    })),
  };
}

export function adminMedia(media: Media) {
  return {
    id: media.id,
    filename: media.filename,
    originalName: media.originalName,
    mimeType: media.mimeType,
    size: media.size,
    width: media.width,
    height: media.height,
    url: media.url,
    alt: media.alt,
    createdAt: media.createdAt,
  };
}

export function adminCertificate(certificate: Certificate & { media: Media | null }) {
  return {
    id: certificate.id,
    nama: certificate.nama,
    penerbit: certificate.penerbit,
    tanggal: certificate.tanggal,
    credentialUrl: certificate.credentialUrl,
    mediaId: certificate.mediaId,
    mediaUrl: certificate.media?.url ?? null,
    sortOrder: certificate.sortOrder,
    published: certificate.published,
    createdAt: certificate.createdAt,
    updatedAt: certificate.updatedAt,
  };
}
