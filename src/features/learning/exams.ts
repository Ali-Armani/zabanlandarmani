// Types for lesson exams. The exams themselves (questions, answer keys, teacher scripts,
// rubrics) live in Supabase. The browser only ever receives a PublicExam, which has no answers;
// answers are compared on the server and reach the browser in a GradeResult after submission.

export type ExamSkill = "written" | "listening" | "speaking";
export type ExamQuestionType = "choice" | "match" | "fill" | "trueFalse" | "order" | "speaking";
export type InterpretationKey = "good" | "written" | "listening" | "speaking";

export interface ExamItem {
  prompt: string;
  /** Answer choices (choice, match, true/false). */
  options?: readonly string[];
  /** Correct answer. Only present on the server; never sent to the browser before grading. */
  answer?: string;
}

export interface RubricCriterion {
  criterion: string;
  points: number;
}

export interface ExamQuestion {
  number: number;
  skill: ExamSkill;
  type: ExamQuestionType;
  title: string;
  points: number;
  instructions: string;
  items: readonly ExamItem[];
  /** Order questions (server only): item indexes, counted from 0, in the correct order. */
  answerOrder?: readonly number[];
  /** Listening questions: what the audio says. */
  teacherScript?: readonly string[];
  /** "perItem": script line i belongs to item i; "dialogue": one conversation for all items. */
  scriptMode?: "perItem" | "dialogue";
  /** Speaking questions: how the learner scores their own answer. */
  rubric?: readonly RubricCriterion[];
  /** Short explanation shown after grading (server only). */
  teacherNote?: string;
}

/** Anything the scoring functions can work on. */
export interface ExamLike {
  questions: readonly ExamQuestion[];
}

export interface PublicExam extends ExamLike {
  lessonId: string;
  title: string;
  level: "A1" | "A2" | "B1";
  suggestedMinutes: string;
  description: string;
  learnerInstructions: readonly string[];
  interpretation: readonly { key: InterpretationKey; heading: string; text: string }[];
}

export interface SkillScore {
  earned: number;
  max: number;
}

/** Per-question result sent back by the server after grading. */
export interface QuestionReview {
  number: number;
  earned: number;
  max: number;
  correctItems: boolean[];
  /** The right answer of every item; null for items without one. */
  correctAnswers: (string | null)[];
  /** Order questions: item indexes (from 0) in the correct order. */
  answerOrder: number[] | null;
  teacherNote: string | null;
  /** The question was left out of the score (its audio could not be played). */
  skipped: boolean;
}

export interface GradeResult {
  bySkill: Record<ExamSkill, SkillScore>;
  auto: SkillScore;
  interpretationKey: InterpretationKey;
  review: QuestionReview[];
}
