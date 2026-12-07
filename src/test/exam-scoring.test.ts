import { describe, it, expect } from "vitest";
import { greetingsExam, examScores } from "@/features/learning/exams";
import {
  answeredItems,
  hasEnoughAnswers,
  isOrderCorrect,
  objectiveResults,
  pickInterpretationKey,
  scoreExam,
  scoreQuestion,
  toTwenty,
  type ExamResponses,
} from "@/features/learning/exam-scoring";

const question = (number: number) => {
  const found = greetingsExam.questions.find((q) => q.number === number);
  if (!found) throw new Error(`Question ${number} is missing`);
  return found;
};

// Every correct answer, as a learner who got everything right would give it.
function perfectResponses(): ExamResponses {
  const responses: ExamResponses = {};
  for (const q of greetingsExam.questions) {
    if (q.type === "speaking") {
      responses[q.number] = {
        rubric: Object.fromEntries((q.rubric ?? []).map((_, i) => [i, true])),
      };
    } else if (q.type === "order") {
      responses[q.number] = { order: [...(q.answerOrder ?? [])] };
    } else {
      responses[q.number] = {
        answers: Object.fromEntries(q.items.map((item, i) => [i, item.answer ?? ""])),
      };
    }
  }
  return responses;
}

describe("exam scoring", () => {
  it("gives full marks for every correct answer", () => {
    const { bySkill, auto } = scoreExam(greetingsExam, perfectResponses());
    const expected = examScores(greetingsExam);
    expect(bySkill.written.earned).toBe(expected.written);
    expect(bySkill.listening.earned).toBe(expected.listening);
    expect(bySkill.speaking.earned).toBe(expected.speaking);
    expect(auto.earned).toBe(expected.written + expected.listening);
    expect(auto.max).toBe(auto.earned);
  });
  it("gives zero for an empty exam but keeps the maximum", () => {
    const { bySkill, auto } = scoreExam(greetingsExam, {});
    expect(bySkill.written.earned).toBe(0);
    expect(bySkill.listening.earned).toBe(0);
    expect(bySkill.speaking.earned).toBe(0);
    expect(auto.max).toBe(examScores(greetingsExam).written + examScores(greetingsExam).listening);
  });
  it("shares a question's points between its items", () => {
    const q = question(1); // 1 point, 2 items
    expect(scoreQuestion(q, { answers: { 0: "Good morning" } }).earned).toBe(0.5);
    expect(scoreQuestion(q, { answers: { 0: "Good morning", 1: "Bye" } }).earned).toBe(1);
    expect(scoreQuestion(q, { answers: { 0: "Goodbye", 1: "Hello" } }).earned).toBe(0);
  });
  it("ignores case and punctuation in typed answers", () => {
    const q = question(5);
    const results = objectiveResults(q, {
      answers: { 0: "hello!", 1: "I'm fine, thanks.", 2: "and you", 3: "GOODBYE" },
    });
    expect(results).toEqual([true, true, true, true]);
    expect(objectiveResults(q, { answers: { 0: "Hi" } })[0]).toBe(false);
  });
  it("accepts an order question only when the whole order is right", () => {
    const q = question(10);
    expect(isOrderCorrect(q, { order: [1, 3, 0, 2] })).toBe(true);
    expect(isOrderCorrect(q, { order: [1, 3, 0] })).toBe(false);
    expect(isOrderCorrect(q, { order: [3, 1, 0, 2] })).toBe(false);
    expect(scoreQuestion(q, { order: [1, 3, 0, 2] }).earned).toBe(q.points);
    expect(scoreQuestion(q, {}).earned).toBe(0);
  });
  it("adds up the ticked speaking criteria", () => {
    const q = question(9); // 4 criteria worth 0.5 each
    expect(scoreQuestion(q, { rubric: { 0: true, 2: true } }).earned).toBe(1);
    expect(scoreQuestion(q, { rubric: { 0: true, 1: false } }).earned).toBe(0.5);
    expect(scoreQuestion(q, {}).earned).toBe(0);
  });
  it("leaves out excluded questions completely", () => {
    const all = scoreExam(greetingsExam, perfectResponses());
    const without = scoreExam(greetingsExam, perfectResponses(), new Set([4, 8, 11, 15]));
    expect(without.bySkill.listening).toEqual({ earned: 0, max: 0 });
    expect(without.auto.max).toBe(all.auto.max - all.bySkill.listening.max);
  });
});

describe("exam feedback", () => {
  it("praises a strong result and names the weakest skill otherwise", () => {
    const strong = scoreExam(greetingsExam, perfectResponses()).bySkill;
    expect(pickInterpretationKey(strong)).toBe("good");
    expect(
      pickInterpretationKey({
        written: { earned: 7, max: 7 },
        listening: { earned: 1, max: 5 },
        speaking: { earned: 7, max: 7 },
      }),
    ).toBe("listening");
    expect(
      pickInterpretationKey({
        written: { earned: 2, max: 7 },
        listening: { earned: 4, max: 5 },
        speaking: { earned: 3, max: 7 },
      }),
    ).toBe("written");
  });
  it("ignores skills without questions", () => {
    expect(
      pickInterpretationKey({
        written: { earned: 0, max: 0 },
        listening: { earned: 0, max: 0 },
        speaking: { earned: 1, max: 7 },
      }),
    ).toBe("speaking");
  });
  it("has a message for every outcome", () => {
    const keys = greetingsExam.interpretation.map((item) => item.key).sort();
    expect(keys).toEqual(["good", "listening", "speaking", "written"]);
  });
});

describe("exam audio", () => {
  it("says how each listening script is played", () => {
    for (const q of greetingsExam.questions.filter((item) => item.skill === "listening")) {
      expect(q.scriptMode === "perItem" || q.scriptMode === "dialogue").toBe(true);
      if (q.scriptMode === "perItem") {
        expect(q.teacherScript?.length).toBe(q.items.length);
      }
    }
  });
});

describe("scores out of 20", () => {
  it("scales to 20 and rounds to the nearest half point", () => {
    expect(toTwenty(12, 12)).toBe(20);
    expect(toTwenty(0, 12)).toBe(0);
    expect(toTwenty(6, 12)).toBe(10);
    expect(toTwenty(11, 12)).toBe(18.5); // 18.33
    expect(toTwenty(1, 3)).toBe(6.5); // 6.67
    expect(toTwenty(7, 19)).toBe(7.5); // 7.37
    expect(toTwenty(5, 12)).toBe(8.5); // 8.33
    expect(toTwenty(3, 0)).toBe(0);
  });
  it("gives 20 to a perfect exam whatever its total points are", () => {
    const { auto } = scoreExam(greetingsExam, perfectResponses());
    expect(toTwenty(auto.earned, auto.max)).toBe(20);
  });
});

describe("completing the lesson", () => {
  const objectiveItems = greetingsExam.questions
    .filter((q) => q.type !== "speaking")
    .reduce((count, q) => count + q.items.length, 0);

  // Gives a wrong answer to the first `count` objective items (order questions count each placed item).
  function answerFirst(count: number): ExamResponses {
    const responses: ExamResponses = {};
    let left = count;
    for (const q of greetingsExam.questions) {
      if (q.type === "speaking") continue;
      if (q.type === "order") {
        const take = Math.min(left, q.items.length);
        // Reversed on purpose: these are answers, but wrong ones.
        responses[q.number] = { order: [...(q.answerOrder ?? [])].reverse().slice(0, take) };
        left -= take;
      } else {
        const answers: Record<number, string> = {};
        for (let i = 0; i < q.items.length && left > 0; i++, left--) answers[i] = "x";
        responses[q.number] = { answers };
      }
    }
    return responses;
  }

  it("counts answered items, right or wrong, and leaves speaking out", () => {
    expect(answeredItems(greetingsExam, {})).toEqual({ answered: 0, total: objectiveItems });
    expect(answeredItems(greetingsExam, perfectResponses())).toEqual({
      answered: objectiveItems,
      total: objectiveItems,
    });
    expect(answeredItems(greetingsExam, answerFirst(5)).answered).toBe(5);
  });
  it("does not count blank answers", () => {
    expect(answeredItems(greetingsExam, { 5: { answers: { 0: "   ", 1: "" } } }).answered).toBe(0);
  });
  it("needs at least half of the items answered", () => {
    const half = Math.ceil(objectiveItems / 2);
    expect(hasEnoughAnswers(greetingsExam, answerFirst(half))).toBe(true);
    expect(hasEnoughAnswers(greetingsExam, answerFirst(half - 1))).toBe(false);
    expect(hasEnoughAnswers(greetingsExam, {})).toBe(false);
    expect(hasEnoughAnswers(greetingsExam, perfectResponses())).toBe(true);
  });
  it("does not need a correct answer, only an answer", () => {
    expect(scoreExam(greetingsExam, answerFirst(objectiveItems)).auto.earned).toBe(0);
    expect(hasEnoughAnswers(greetingsExam, answerFirst(objectiveItems))).toBe(true);
  });
  it("leaves excluded questions out of the count", () => {
    const excluded = new Set([4, 8, 11, 15]);
    const { total } = answeredItems(greetingsExam, {}, excluded);
    expect(total < objectiveItems).toBe(true);
    expect(hasEnoughAnswers(greetingsExam, perfectResponses(), excluded)).toBe(true);
  });
});
