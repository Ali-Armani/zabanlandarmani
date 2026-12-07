import { normalizeAnswer } from "./content";
import type { ExamQuestion, ExamSkill, InterpretationKey, LessonExam } from "./exams";

/** What the learner did on one question. Items are addressed by their index in the question. */
export interface QuestionResponse {
  /** Typed or chosen answers (choice, match, fill, true/false). */
  answers?: Record<number, string>;
  /** Order questions: item indexes in the order the learner picked them. */
  order?: number[];
  /** Speaking questions: which rubric criteria the learner ticked in the self-check. */
  rubric?: Record<number, boolean>;
}
export type ExamResponses = Record<number, QuestionResponse | undefined>;

export interface SkillScore {
  earned: number;
  max: number;
}

// Half points are the smallest unit used by the exams; rounding keeps sums free of float noise.
const round = (value: number) => Math.round(value * 100) / 100;

/** For objective questions: whether each item was answered correctly. */
export function objectiveResults(
  question: ExamQuestion,
  response: QuestionResponse | undefined,
): boolean[] {
  return question.items.map((item, index) => {
    const given = response?.answers?.[index];
    if (given === undefined || item.answer === undefined) return false;
    return normalizeAnswer(given) === normalizeAnswer(item.answer);
  });
}

export function isOrderCorrect(question: ExamQuestion, response: QuestionResponse | undefined) {
  const given = response?.order ?? [];
  const expected = question.answerOrder ?? [];
  return given.length === expected.length && expected.every((value, i) => given[i] === value);
}

export function scoreQuestion(question: ExamQuestion, response: QuestionResponse | undefined) {
  const max = question.points;
  if (question.type === "speaking") {
    // Speaking cannot be marked by the site; the learner ticks what they managed to do.
    const earned = (question.rubric ?? []).reduce(
      (sum, criterion, index) => sum + (response?.rubric?.[index] ? criterion.points : 0),
      0,
    );
    return { earned: round(earned), max, correctItems: [] as boolean[] };
  }
  if (question.type === "order") {
    const ok = isOrderCorrect(question, response);
    return { earned: ok ? max : 0, max, correctItems: [ok] };
  }
  const correctItems = objectiveResults(question, response);
  const perItem = max / question.items.length;
  return {
    earned: round(correctItems.filter(Boolean).length * perItem),
    max,
    correctItems,
  };
}

/**
 * Adds up the scores per skill. Questions listed in `excluded` (for example listening questions
 * whose audio could not be played) count for nothing, neither earned nor maximum.
 */
export function scoreExam(
  exam: LessonExam,
  responses: ExamResponses,
  excluded: ReadonlySet<number> = new Set(),
) {
  const bySkill: Record<ExamSkill, SkillScore> = {
    written: { earned: 0, max: 0 },
    listening: { earned: 0, max: 0 },
    speaking: { earned: 0, max: 0 },
  };
  for (const question of exam.questions) {
    if (excluded.has(question.number)) continue;
    const result = scoreQuestion(question, responses[question.number]);
    bySkill[question.skill].earned = round(bySkill[question.skill].earned + result.earned);
    bySkill[question.skill].max = round(bySkill[question.skill].max + result.max);
  }
  // Written and listening are marked by the site; speaking is the learner's own judgement.
  const auto: SkillScore = {
    earned: round(bySkill.written.earned + bySkill.listening.earned),
    max: round(bySkill.written.max + bySkill.listening.max),
  };
  return { bySkill, auto };
}

/** The weakest skill below 80%, or "good" when every skill is at least 80%. */
export function pickInterpretationKey(bySkill: Record<ExamSkill, SkillScore>): InterpretationKey {
  let weakest: ExamSkill | null = null;
  let lowest = 0.8;
  for (const skill of ["written", "listening", "speaking"] as const) {
    const { earned, max } = bySkill[skill];
    if (max <= 0) continue;
    const ratio = earned / max;
    if (ratio < lowest) {
      lowest = ratio;
      weakest = skill;
    }
  }
  return weakest ?? "good";
}

/** Every score shown to the learner is out of 20, the scale used in Iranian schools. */
export const SCORE_SCALE = 20;

/** Scales a score to 20 and rounds it to the nearest half point (for example 18.33 becomes 18.5). */
export function toTwenty(earned: number, max: number): number {
  if (max <= 0) return 0;
  return Math.round((earned / max) * SCORE_SCALE * 2) / 2;
}

/** At least this share of the answerable items must be answered for the lesson to count as done. */
export const MIN_ANSWERED_RATIO = 0.5;

/**
 * Counts how many items the learner answered (right or wrong). Speaking questions are left out
 * because they are only a self-check, and so are excluded questions (no audio).
 */
export function answeredItems(
  exam: LessonExam,
  responses: ExamResponses,
  excluded: ReadonlySet<number> = new Set(),
) {
  let answered = 0;
  let total = 0;
  for (const question of exam.questions) {
    if (question.type === "speaking" || excluded.has(question.number)) continue;
    const response = responses[question.number];
    total += question.items.length;
    if (question.type === "order") {
      answered += Math.min(response?.order?.length ?? 0, question.items.length);
    } else {
      answered += question.items.filter(
        (_, index) => (response?.answers?.[index] ?? "").trim() !== "",
      ).length;
    }
  }
  return { answered, total };
}

export function hasEnoughAnswers(
  exam: LessonExam,
  responses: ExamResponses,
  excluded: ReadonlySet<number> = new Set(),
) {
  const { answered, total } = answeredItems(exam, responses, excluded);
  return total === 0 || answered / total >= MIN_ANSWERED_RATIO;
}
