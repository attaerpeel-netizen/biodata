export interface AdminMe {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface AdminProjectImage {
  id: string;
  mediaId: string;
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
  sortOrder: number;
}

export interface AdminProject {
  id: string;
  slug: string;
  nama: string;
  deskripsi: string;
  techStack: string[];
  demoUrl: string | null;
  githubUrl: string | null;
  published: boolean;
  sortOrder: number;
  images: AdminProjectImage[];
}

export interface ProjectInput {
  nama: string;
  slug: string;
  deskripsi: string;
  techStack: string[];
  demoUrl: string;
  githubUrl: string;
  published: boolean;
  sortOrder: number;
  images: { mediaId: string; alt: string }[];
}

export interface AdminProfile {
  id: string;
  nama: string;
  namaDepan: string;
  namaBelakang: string;
  sekolah: string;
  alamat: string;
  tempatLahir: string;
  tanggalLahir: string;
  email: string;
  githubUsername: string;
  githubUrl: string;
  instagramUsername: string;
  instagramUrl: string;
  labelProfil: string;
  peranUtama: string;
  peranSorot: string;
  peranAkhir: string;
  deskripsi: string;
  motto: string;
  about: string;
  fotoMediaId: string | null;
  fotoUrl: string | null;
}

export type ProfileInput = Omit<AdminProfile, "id" | "fotoUrl">;

export interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  width: number | null;
  height: number | null;
  url: string;
  alt: string;
  createdAt: string;
}

export interface SkillItem {
  id: string;
  nama: string;
  sortOrder: number;
  published: boolean;
}

export interface AdminHobbyImage {
  id: string;
  mediaId: string;
  url: string;
  alt: string;
  sortOrder: number;
}

export interface AdminHobby {
  id: string;
  nama: string;
  sortOrder: number;
  published: boolean;
  images: AdminHobbyImage[];
}

export interface HobbyInput {
  nama: string;
  sortOrder: number;
  published: boolean;
  images: { mediaId: string }[];
}

export interface ExperienceItem {
  id: string;
  posisi: string;
  organisasi: string;
  lokasi: string;
  mulai: string;
  selesai: string | null;
  deskripsi: string;
  sortOrder: number;
  published: boolean;
}

export interface EducationItem {
  id: string;
  institusi: string;
  jurusan: string;
  mulai: string;
  selesai: string | null;
  deskripsi: string;
  sortOrder: number;
  published: boolean;
}

export interface CertificateItem {
  id: string;
  nama: string;
  penerbit: string;
  tanggal: string | null;
  credentialUrl: string | null;
  mediaId: string | null;
  mediaUrl: string | null;
  sortOrder: number;
  published: boolean;
}

export interface ContactMessage {
  id: string;
  nama: string;
  email: string;
  subjek: string;
  pesan: string;
  isRead: boolean;
  createdAt: string;
}

export interface DashboardStats {
  projects: number;
  publishedProjects: number;
  skills: number;
  certificates: number;
  messages: number;
  unread: number;
  media: number;
}

export interface DashboardData {
  stats: DashboardStats;
  recentMessages: ContactMessage[];
}

export interface SiteSettings {
  siteTitle: string;
  metaDescription: string;
  themeColor: string;
}
