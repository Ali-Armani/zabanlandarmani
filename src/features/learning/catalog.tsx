import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Catalog, Level } from "./content";

const CatalogContext = createContext<Catalog | null>(null);

/** Gives every component the lesson list loaded from Supabase by the root route. */
export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error("CatalogProvider required");
  return useMemo(
    () => ({
      ...catalog,
      levelOf: (lessonId: string): Level =>
        catalog.lessons.find((lesson) => lesson.id === lessonId)?.level ?? "A1",
    }),
    [catalog],
  );
}
