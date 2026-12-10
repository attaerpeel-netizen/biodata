import { createContext } from "react";
import type { ContentState, SiteSettings } from "../types/content";

export interface ContentContextValue extends ContentState {
  ready: boolean;
  settings: SiteSettings | null;
}

export const ContentContext = createContext<ContentContextValue | null>(null);
