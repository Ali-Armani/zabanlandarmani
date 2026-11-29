import { lessons, vocabulary } from "./content";

export interface LearningState {
  name: string;
  completed: string[];
  favorites: string[];
  knownWords: string[];
  xp: number;
  goal: number;
  dark: boolean;
  minutes: number;
  placement: string | null;
}

export const initialState: LearningState = {
  name: "دوست من",
  completed: [],
  favorites: [],
  knownWords: [],
  xp: 0,
  goal: 15,
  dark: false,
  minutes: 0,
  placement: null,
};

// Bump the version suffix if the saved shape ever changes in a way old data cannot satisfy.
export const STORAGE_KEY = "zaban-land:progress:v1";

// Anything read from the browser is untrusted: the person, an extension, or a script on the
// page may have changed it. Everything is validated field by field before it is used.
const MAX_STORED_CHARS = 200_000;
const lessonIds = new Set(lessons.map((lesson) => lesson.id));
const vocabularyWords = new Set(vocabulary.map((item) => item.word));
const favoriteKeys = new Set([...lessonIds, ...vocabularyWords]);

const cleanList = (value: unknown, allowed: Set<string>): string[] =>
  Array.isArray(value)
    ? [...new Set(value.filter((item): item is string => typeof item === "string" && allowed.has(item)))]
    : [];

const cleanNumber = (value: unknown, fallback: number, min: number, max: number): number =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(min, Math.round(value)))
    : fallback;

export function sanitizeProgress(raw: unknown): LearningState {
  const data = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const name = typeof data.name === "string" ? data.name.trim().slice(0, 60) : "";
  return {
    name: name || initialState.name,
    // Lessons or words that no longer exist (for example removed lessons) are dropped, so
    // they can never inflate the progress numbers.
    completed: cleanList(data.completed, lessonIds),
    // Favorites can be lessons or vocabulary words.
    favorites: cleanList(data.favorites, favoriteKeys),
    knownWords: cleanList(data.knownWords, vocabularyWords),
    xp: cleanNumber(data.xp, 0, 0, 1_000_000),
    goal: cleanNumber(data.goal, initialState.goal, 1, 240),
    dark: data.dark === true,
    minutes: cleanNumber(data.minutes, 0, 0, 1_000_000),
    placement:
      typeof data.placement === "string" && data.placement.length > 0 && data.placement.length <= 20
        ? data.placement
        : null,
  };
}

export function parseProgress(text: string | null): LearningState | null {
  if (!text || text.length > MAX_STORED_CHARS) return null;
  try {
    return sanitizeProgress(JSON.parse(text));
  } catch {
    return null;
  }
}

// Storage can be unavailable (private mode, blocked cookies, full quota). Failing quietly
// keeps the app working for the current visit, just without saving.
export function loadProgress(): LearningState | null {
  try {
    return parseProgress(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveProgress(state: LearningState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}
