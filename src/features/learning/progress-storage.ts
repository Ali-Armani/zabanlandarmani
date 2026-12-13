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

/** The lessons and words that exist right now (they come from Supabase). */
export interface KnownContent {
  lessonIds: ReadonlySet<string>;
  words: ReadonlySet<string>;
}

// If the lists are empty (for example the database did not answer), nothing is filtered out:
// wiping saved progress because of a temporary problem would be much worse.
const keepOnly = (value: unknown, allowed: ReadonlySet<string>): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (item): item is string =>
              typeof item === "string" && (allowed.size === 0 || allowed.has(item)),
          ),
        ),
      ]
    : [];

const cleanNumber = (value: unknown, fallback: number, min: number, max: number): number =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(min, Math.round(value)))
    : fallback;

export function sanitizeProgress(raw: unknown, known: KnownContent): LearningState {
  const data = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const name = typeof data.name === "string" ? data.name.trim().slice(0, 60) : "";
  return {
    name: name || initialState.name,
    // Lessons or words that no longer exist (for example removed lessons) are dropped, so
    // they can never inflate the progress numbers.
    completed: keepOnly(data.completed, known.lessonIds),
    // Favorites can be lessons or vocabulary words.
    favorites: keepOnly(
      data.favorites,
      new Set(known.lessonIds.size && known.words.size ? [...known.lessonIds, ...known.words] : []),
    ),
    knownWords: keepOnly(data.knownWords, known.words),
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

export function parseProgress(text: string | null, known: KnownContent): LearningState | null {
  if (!text || text.length > MAX_STORED_CHARS) return null;
  try {
    return sanitizeProgress(JSON.parse(text), known);
  } catch {
    return null;
  }
}

// Storage can be unavailable (private mode, blocked cookies, full quota). Failing quietly
// keeps the app working for the current visit, just without saving.
export function loadProgress(known: KnownContent): LearningState | null {
  try {
    return parseProgress(window.localStorage.getItem(STORAGE_KEY), known);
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
