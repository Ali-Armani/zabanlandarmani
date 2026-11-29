import { describe, it, expect } from "vitest";
import { lessons, vocabulary } from "@/features/learning/content";
import {
  initialState,
  parseProgress,
  sanitizeProgress,
} from "@/features/learning/progress-storage";

describe("saved progress", () => {
  it("falls back to the defaults for missing or broken data", () => {
    expect(parseProgress(null)).toBe(null);
    expect(parseProgress("not json")).toBe(null);
    expect(parseProgress("x".repeat(300_000))).toBe(null);
    expect(sanitizeProgress(null)).toEqual(initialState);
    expect(sanitizeProgress("text")).toEqual(initialState);
    expect(sanitizeProgress([])).toEqual(initialState);
  });
  it("keeps valid progress unchanged", () => {
    const state = {
      name: "Ben",
      completed: [lessons[0].id],
      favorites: [lessons[1].id, vocabulary[0].word],
      knownWords: [vocabulary[0].word],
      xp: 40,
      goal: 10,
      dark: true,
      minutes: 10,
      placement: "A1",
    };
    expect(sanitizeProgress(state)).toEqual(state);
    expect(parseProgress(JSON.stringify(state))).toEqual(state);
  });
  it("drops lessons and words that no longer exist and removes duplicates", () => {
    const result = sanitizeProgress({
      completed: ["jobs", lessons[0].id, lessons[0].id],
      favorites: ["cafe", "no-such-word"],
      knownWords: ["no-such-word", vocabulary[0].word],
    });
    expect(result.completed).toEqual([lessons[0].id]);
    expect(result.favorites).toEqual([]);
    expect(result.knownWords).toEqual([vocabulary[0].word]);
  });
  it("rejects values of the wrong type and clamps numbers", () => {
    const result = sanitizeProgress({
      name: 42,
      completed: "numbers",
      xp: -5,
      minutes: 1e12,
      goal: "15",
      dark: "yes",
      placement: { level: "A1" },
    });
    expect(result.name).toBe(initialState.name);
    expect(result.completed).toEqual([]);
    expect(result.xp).toBe(0);
    expect(result.minutes).toBe(1_000_000);
    expect(result.goal).toBe(initialState.goal);
    expect(result.dark).toBe(false);
    expect(result.placement).toBe(null);
  });
  it("limits the length of the saved name and ignores blank names", () => {
    expect(sanitizeProgress({ name: "a".repeat(200) }).name).toHaveLength(60);
    expect(sanitizeProgress({ name: "   " }).name).toBe(initialState.name);
  });
});
