import { api } from "./client";
import type { PublicSite } from "../../types/content";

export const publicApi = {
  getSite: () => api.get<PublicSite>("/api/public/site"),
};
