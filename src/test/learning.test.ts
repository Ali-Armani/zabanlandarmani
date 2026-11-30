import { describe, it, expect } from "vitest";
import {
  units,
  lessons,
  vocabulary,
  normalizeAnswer,
  placementLevel,
  levelOf,
} from "@/features/learning/content";
import { exams, examFor, examScores } from "@/features/learning/exams";
describe("A1 to B1 learning foundation", () => {
  it("includes the current A1 lessons in order", () => {
    expect(units.filter((u) => u.level === "A1").map((u) => u.id)).toEqual([
      "english-alphabet",
      "spelling",
      "numbers-1-19",
      "numbers",
      "greetings",
    ]);
  });
  it("keeps A1, A2 and B1 in order and ids prefixed by level", () => {
    const levels = units.map((u) => u.level);
    expect(levels).toEqual([...levels].sort());
    expect(units.filter((u) => u.level === "A2").length).toBeGreaterThan(0);
    expect(units.filter((u) => u.level === "B1").length).toBeGreaterThan(0);
    for (const u of units) {
      if (u.level === "A2") expect(u.id.startsWith("a2-")).toBe(true);
      if (u.level === "B1") expect(u.id.startsWith("b1-")).toBe(true);
    }
  });
  it("keeps higher levels outside the active curriculum", () => {
    expect(units.every((u) => ["A1", "A2", "B1"].includes(u.level))).toBe(true);
    expect(levelOf("english-alphabet")).toBe("A1");
    expect(levelOf("a2-simple")).toBe("A2");
    expect(levelOf("b1-simplecont")).toBe("B1");
  });
  it("every lesson includes interactive, speaking and communicative practice", () => {
    for (const lesson of lessons) {
      expect(lesson.activities.map((a) => a.kind)).toEqual(["choice", "writing", "speaking"]);
      expect(lesson.task.length).toBeGreaterThan(10);
      expect(lesson.vocabulary.length).toBeGreaterThan(0);
    }
  });
  it("checks concrete answers", () => {
    expect(lessons.find((l) => l.id === "numbers")?.activities[0]?.answer).toBe("Thirty-five");
    expect(lessons.find((l) => l.id === "greetings")?.activities[0]?.answer).toBe("Good morning!");
  });
  it("normalizes casing and punctuation without accepting wrong words", () => {
    expect(normalizeAnswer("I am a student!")).toBe(normalizeAnswer("i am a student."));
    expect(normalizeAnswer("I is a student")).not.toBe(normalizeAnswer("I am a student"));
    expect(normalizeAnswer("I'm a doctor.")).toBe(normalizeAnswer("I’m a doctor."));
  });
  it("keeps repeated words in one notebook entry", () => {
    expect(vocabulary.filter((word) => word.word === "alphabet")).toHaveLength(1);
    expect(vocabulary.filter((word) => word.word === "how many")).toHaveLength(1);
  });
  it("keeps lesson ids unique and URL-safe", () => {
    const ids = lessons.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))).toBe(true);
  });
  it("has exactly one correct option in every multiple-choice question", () => {
    for (const lesson of lessons) {
      const choice = lesson.activities[0];
      const options = (choice?.options ?? []).map(normalizeAnswer);
      expect(new Set(options).size).toBe(options.length);
      expect(
        options.filter((option) => option === normalizeAnswer(choice?.answer ?? "")),
      ).toHaveLength(1);
    }
  });
  it("keeps notebook words unique and different from lesson ids", () => {
    const words = vocabulary.map((item) => item.word);
    expect(new Set(words).size).toBe(words.length);
    const ids = new Set(lessons.map((lesson) => lesson.id));
    expect(words.filter((word) => ids.has(word))).toEqual([]);
  });
  it("recommends foundational learning for low placement performance", () => {
    expect(placementLevel(2, 6)).toBe("A1");
    expect(placementLevel(5, 6)).toBe("A1-ready");
  });
});

describe("lesson exams", () => {
  it("belong to existing lessons and are found by lesson id", () => {
    const ids = new Set(lessons.map((lesson) => lesson.id));
    for (const exam of exams) {
      expect(ids.has(exam.lessonId)).toBe(true);
      expect(examFor(exam.lessonId)).toBe(exam);
    }
    expect(examFor("no-such-lesson")).toBe(undefined);
  });
  it("number the questions in order and give every question points", () => {
    for (const exam of exams) {
      expect(exam.questions.map((q) => q.number)).toEqual(exam.questions.map((_, i) => i + 1));
      for (const question of exam.questions) {
        expect(question.points).toBeGreaterThan(0);
        expect(question.items.length).toBeGreaterThan(0);
      }
    }
  });
  it("give every objective item an answer that is one of its options", () => {
    for (const exam of exams) {
      for (const question of exam.questions) {
        if (question.type === "speaking" || question.type === "order") continue;
        for (const item of question.items) {
          expect(typeof item.answer).toBe("string");
          if (item.options) {
            const options = item.options.map(normalizeAnswer);
            expect(new Set(options).size).toBe(options.length);
            expect(options.filter((o) => o === normalizeAnswer(item.answer ?? ""))).toHaveLength(1);
          }
        }
      }
    }
  });
  it("list every item exactly once in order questions", () => {
    for (const exam of exams) {
      for (const question of exam.questions.filter((q) => q.type === "order")) {
        const order = [...(question.answerOrder ?? [])].sort();
        expect(order).toEqual(question.items.map((_, i) => i));
      }
    }
  });
  it("give every listening question a teacher script and every speaking question a rubric", () => {
    for (const exam of exams) {
      for (const question of exam.questions) {
        if (question.skill === "listening") {
          expect((question.teacherScript ?? []).length).toBeGreaterThan(0);
        }
        if (question.skill === "speaking") {
          const rubricTotal = (question.rubric ?? []).reduce((sum, c) => sum + c.points, 0);
          expect(rubricTotal).toBe(question.points);
        }
      }
    }
  });
  it("add up the scores from the questions", () => {
    for (const exam of exams) {
      const scores = examScores(exam);
      const all = exam.questions.reduce((sum, q) => sum + q.points, 0);
      expect(scores.total).toBe(all);
      expect(scores.written + scores.listening + scores.speaking).toBe(all);
    }
  });
  it("keep the exam, answer key and teacher guide out of the lesson text", () => {
    for (const exam of exams) {
      const lesson = lessons.find((l) => l.id === exam.lessonId);
      expect(lesson?.explanation.includes("پاسخ‌نامه")).toBe(false);
      expect(lesson?.explanation.includes("راهنمای مدرس")).toBe(false);
      expect(lesson?.explanation.includes(exam.title)).toBe(false);
    }
  });
});
