import { describe, it, expect } from "vitest";
import {
  initialState,
  parseProgress,
  sanitizeProgress,
  type KnownContent,
} from "@/features/learning/progress-storage";

// The real lessons and words come from Supabase; the tests use a tiny catalog of their own.
const known: KnownContent = {
  lessonIds: new Set(["lesson-a", "lesson-b"]),
  words: new Set(["hello", "goodbye"]),
};
const empty: KnownContent = { lessonIds: new Set(), words: new Set() };

describe("saved progress", () => {
  it("falls back to the defaults for missing or broken data", () => {
    expect(parseProgress(null, known)).toBe(null);
    expect(parseProgress("not json", known)).toBe(null);
    expect(parseProgress("x".repeat(300_000), known)).toBe(null);
    expect(sanitizeProgress(null, known)).toEqual(initialState);
    expect(sanitizeProgress("text", known)).toEqual(initialState);
    expect(sanitizeProgress([], known)).toEqual(initialState);
  });
  it("keeps valid progress unchanged", () => {
    const state = {
      name: "Ben",
      completed: ["lesson-a"],
      favorites: ["lesson-b", "hello"],
      knownWords: ["hello"],
      xp: 40,
      goal: 10,
      dark: true,
      minutes: 10,
      placement: "A1",
    };
    expect(sanitizeProgress(state, known)).toEqual(state);
    expect(parseProgress(JSON.stringify(state), known)).toEqual(state);
  });
  it("drops lessons and words that no longer exist and removes duplicates", () => {
    const result = sanitizeProgress(
      {
        completed: ["jobs", "lesson-a", "lesson-a"],
        favorites: ["cafe", "no-such-word"],
        knownWords: ["no-such-word", "hello"],
      },
      known,
    );
    expect(result.completed).toEqual(["lesson-a"]);
    expect(result.favorites).toEqual([]);
    expect(result.knownWords).toEqual(["hello"]);
  });
  it("keeps saved lists when the catalog is empty (the database did not answer)", () => {
    const result = sanitizeProgress({ completed: ["lesson-a"], knownWords: ["hello"] }, empty);
    expect(result.completed).toEqual(["lesson-a"]);
    expect(result.knownWords).toEqual(["hello"]);
  });
  it("rejects values of the wrong type and clamps numbers", () => {
    const result = sanitizeProgress(
      {
        name: 42,
        completed: "numbers",
        xp: -5,
        minutes: 1e12,
        goal: "15",
        dark: "yes",
        placement: { level: "A1" },
      },
      known,
    );
    expect(result.name).toBe(initialState.name);
    expect(result.completed).toEqual([]);
    expect(result.xp).toBe(0);
    expect(result.minutes).toBe(1_000_000);
    expect(result.goal).toBe(initialState.goal);
    expect(result.dark).toBe(false);
    expect(result.placement).toBe(null);
  });
  it("limits the length of the saved name and ignores blank names", () => {
    expect(sanitizeProgress({ name: "a".repeat(200) }, known).name).toHaveLength(60);
    expect(sanitizeProgress({ name: "   " }, known).name).toBe(initialState.name);
  });
});
