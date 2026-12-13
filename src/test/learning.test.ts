import { describe, it, expect } from "vitest";
import { isLessonId, normalizeAnswer, placementLevel } from "@/features/learning/content";

// Lessons, questions and answers are stored in Supabase, so there is no lesson data to test
// here: only the small helpers that the browser and the server share.
describe("lesson helpers", () => {
  it("accepts only plain lesson ids", () => {
    expect(isLessonId("english-alphabet")).toBe(true);
    expect(isLessonId("numbers-1-19")).toBe(true);
    expect(isLessonId("a2-simple")).toBe(true);
    expect(isLessonId("")).toBe(false);
    expect(isLessonId("Greetings")).toBe(false);
    expect(isLessonId("greetings--x")).toBe(false);
    expect(isLessonId("../etc/passwd")).toBe(false);
    expect(isLessonId("a".repeat(81))).toBe(false);
  });
  it("normalizes casing and punctuation without accepting wrong words", () => {
    expect(normalizeAnswer("I am a student!")).toBe(normalizeAnswer("i am a student."));
    expect(normalizeAnswer("I is a student")).not.toBe(normalizeAnswer("I am a student"));
    expect(normalizeAnswer("I'm a doctor.")).toBe(normalizeAnswer("I’m a doctor."));
  });
  it("recommends foundational learning for low placement performance", () => {
    expect(placementLevel(2, 6)).toBe("A1");
    expect(placementLevel(5, 6)).toBe("A1-ready");
  });
});
