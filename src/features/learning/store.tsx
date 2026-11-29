import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  STORAGE_KEY,
  initialState,
  loadProgress,
  parseProgress,
  saveProgress,
  type LearningState,
} from "./progress-storage";

interface LearningContext extends LearningState {
  update: (patch: Partial<LearningState>) => void;
  complete: (id: string) => void;
  toggleFavorite: (id: string) => void;
  markKnown: (word: string) => void;
  reset: () => void;
}
const Context = createContext<LearningContext | null>(null);
export function LearningProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initialState);
  // The server cannot read the browser's storage, so the first render always uses the defaults
  // (this keeps server and browser HTML identical). Saved progress is loaded right after mount.
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = loadProgress();
    if (saved) setState(saved);
    setLoaded(true);
  }, []);

  // Never save before the saved progress has been loaded, or the defaults would overwrite it.
  useEffect(() => {
    if (loaded) saveProgress(state);
  }, [state, loaded]);

  // Keep several open tabs in sync so an older tab cannot overwrite newer progress.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next = parseProgress(event.newValue);
      if (next) setState(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = (patch: Partial<LearningState>) => setState((old) => ({ ...old, ...patch }));
  const complete = (id: string) =>
    setState((old) =>
      old.completed.includes(id)
        ? old
        : { ...old, completed: [...old.completed, id], xp: old.xp + 20, minutes: old.minutes + 5 },
    );
  const toggleFavorite = (id: string) =>
    setState((old) => ({
      ...old,
      favorites: old.favorites.includes(id)
        ? old.favorites.filter((f) => f !== id)
        : [...old.favorites, id],
    }));
  const markKnown = (word: string) =>
    setState((old) => ({
      ...old,
      knownWords: old.knownWords.includes(word) ? old.knownWords : [...old.knownWords, word],
    }));
  // Clears all progress and settings; the cleared state is then saved over the old data.
  const reset = () => setState(initialState);
  return (
    <Context.Provider value={{ ...state, update, complete, toggleFavorite, markKnown, reset }}>
      <div className={state.dark ? "dark" : ""}>{children}</div>
    </Context.Provider>
  );
}
export function useLearning() {
  const context = useContext(Context);
  if (!context) throw new Error("LearningProvider required");
  return context;
}
