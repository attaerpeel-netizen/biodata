import { useContext } from "react";
import { ContentContext, type ContentContextValue } from "./content-context";

export function useContent(): ContentContextValue {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent harus dipakai di dalam ContentProvider");
  }
  return context;
}
