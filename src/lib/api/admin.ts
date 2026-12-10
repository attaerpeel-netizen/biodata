import { api } from "./client";
import type {
  AdminHobby,
  AdminMe,
  AdminProfile,
  AdminProject,
  CertificateItem,
  ContactMessage,
  DashboardData,
  EducationItem,
  ExperienceItem,
  HobbyInput,
  MediaItem,
  ProfileInput,
  ProjectInput,
  SiteSettings,
  SkillItem,
} from "../../types/admin";

export const authApi = {
  me: () => api.get<{ admin: AdminMe }>("/api/auth/me"),
  login: (identifier: string, password: string) =>
    api.post<{ admin: AdminMe }>("/api/auth/login", { identifier, password }),
  logout: () => api.post<void>("/api/auth/logout"),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.patch<void>("/api/auth/password", { currentPassword, newPassword }),
};

export const dashboardApi = {
  get: () => api.get<DashboardData>("/api/admin/dashboard"),
};

export const projectsApi = {
  list: () => api.get<{ projects: AdminProject[] }>("/api/admin/projects"),
  create: (input: ProjectInput) =>
    api.post<{ project: AdminProject }>("/api/admin/projects", input),
  update: (id: string, input: ProjectInput) =>
    api.put<{ project: AdminProject }>(`/api/admin/projects/${id}`, input),
  setPublished: (id: string, published: boolean) =>
    api.patch<{ project: AdminProject }>(`/api/admin/projects/${id}/publish`, { published }),
  remove: (id: string) => api.delete<void>(`/api/admin/projects/${id}`),
};

export const profileApi = {
  get: () => api.get<{ profile: AdminProfile | null }>("/api/admin/profile"),
  update: (input: ProfileInput) =>
    api.put<{ profile: AdminProfile }>("/api/admin/profile", input),
};

export const skillsApi = {
  list: () => api.get<{ skills: SkillItem[] }>("/api/admin/skills"),
  create: (input: Pick<SkillItem, "nama" | "sortOrder" | "published">) =>
    api.post<{ skill: SkillItem }>("/api/admin/skills", input),
  update: (id: string, input: Pick<SkillItem, "nama" | "sortOrder" | "published">) =>
    api.put<{ skill: SkillItem }>(`/api/admin/skills/${id}`, input),
  remove: (id: string) => api.delete<void>(`/api/admin/skills/${id}`),
};

export const experienceApi = {
  list: () => api.get<{ experiences: ExperienceItem[] }>("/api/admin/experience"),
  create: (input: Omit<ExperienceItem, "id" | "selesai"> & { selesai: string }) =>
    api.post<{ experience: ExperienceItem }>("/api/admin/experience", input),
  update: (id: string, input: Omit<ExperienceItem, "id" | "selesai"> & { selesai: string }) =>
    api.put<{ experience: ExperienceItem }>(`/api/admin/experience/${id}`, input),
  remove: (id: string) => api.delete<void>(`/api/admin/experience/${id}`),
};

export const educationApi = {
  list: () => api.get<{ education: EducationItem[] }>("/api/admin/education"),
  create: (input: Omit<EducationItem, "id" | "selesai"> & { selesai: string }) =>
    api.post<{ education: EducationItem }>("/api/admin/education", input),
  update: (id: string, input: Omit<EducationItem, "id" | "selesai"> & { selesai: string }) =>
    api.put<{ education: EducationItem }>(`/api/admin/education/${id}`, input),
  remove: (id: string) => api.delete<void>(`/api/admin/education/${id}`),
};

export const hobbiesApi = {
  list: () => api.get<{ hobbies: AdminHobby[] }>("/api/admin/hobbies"),
  create: (input: HobbyInput) => api.post<{ hobby: AdminHobby }>("/api/admin/hobbies", input),
  update: (id: string, input: HobbyInput) =>
    api.put<{ hobby: AdminHobby }>(`/api/admin/hobbies/${id}`, input),
  remove: (id: string) => api.delete<void>(`/api/admin/hobbies/${id}`),
};

export const certificatesApi = {
  list: () => api.get<{ certificates: CertificateItem[] }>("/api/admin/certificates"),
  create: (input: Record<string, unknown>) =>
    api.post<{ certificate: CertificateItem }>("/api/admin/certificates", input),
  update: (id: string, input: Record<string, unknown>) =>
    api.put<{ certificate: CertificateItem }>(`/api/admin/certificates/${id}`, input),
  remove: (id: string) => api.delete<void>(`/api/admin/certificates/${id}`),
};

export const messagesApi = {
  list: () => api.get<{ messages: ContactMessage[]; unread: number }>("/api/admin/messages"),
  markRead: (id: string) =>
    api.patch<{ message: ContactMessage }>(`/api/admin/messages/${id}/read`),
  remove: (id: string) => api.delete<void>(`/api/admin/messages/${id}`),
};

export const settingsApi = {
  get: () => api.get<{ settings: SiteSettings }>("/api/admin/settings"),
  update: (input: SiteSettings) =>
    api.put<{ settings: SiteSettings }>("/api/admin/settings", input),
};

export const mediaApi = {
  list: (search = "") =>
    api.get<{ media: MediaItem[] }>(
      `/api/admin/media${search ? `?search=${encodeURIComponent(search)}` : ""}`,
    ),
  upload: (file: File, alt = "") => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("alt", alt);
    return api.upload<{ media: MediaItem }>("/api/admin/media", formData);
  },
  updateAlt: (id: string, alt: string) =>
    api.patch<{ media: MediaItem }>(`/api/admin/media/${id}`, { alt }),
  remove: (id: string) => api.delete<void>(`/api/admin/media/${id}`),
};
