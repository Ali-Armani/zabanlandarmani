// Types and small helpers shared by the browser and the server.
// Lesson texts, questions, answer keys and answers are NOT in the code: they live in Supabase
// and reach the site only through the server functions in src/lib/content.functions.ts.

export type Skill = "listening" | "speaking" | "reading" | "writing";
export type Level = "A1" | "A2" | "B1";

export interface Vocabulary {
  word: string;
  meaning: string;
  example: string;
  chunk: string;
}

/** What the lists (dashboard, levels, progress) need to know about a lesson. */
export interface LessonSummary {
  id: string;
  level: Level;
  title: string;
  description: string;
  icon: string;
  skill: Skill;
}

/** The catalog is loaded once for the whole site (see the root route). */
export interface Catalog {
  lessons: LessonSummary[];
  /** Every word of every lesson, one entry per word. */
  vocabulary: Vocabulary[];
}

/** A practice step as the learner may see it. The correct answer is NOT part of it. */
export interface PublicActivity {
  position: number;
  kind: "choice" | "writing" | "speaking";
  prompt: string;
  options?: string[];
  /** Sentence shown for writing and speaking steps. */
  displayText?: string;
}

/** One lesson with its text. Answer keys and explanations of answers are not included. */
export interface LessonDetail extends LessonSummary {
  explanation: string;
  examples: string[];
  vocabulary: Vocabulary[];
  activities: PublicActivity[];
  task: string;
  hasExam: boolean;
}

/** Result of checking one practice step; produced by the server. */
export interface ActivityCheck {
  correct: boolean;
  feedback: string;
  /** The right answer, sent only when the learner's answer was wrong. */
  expected: string | null;
}

/** Lesson ids appear in addresses (/lesson/<id>), so only plain lowercase words and numbers are allowed. */
export const isLessonId = (value: string) =>
  value.length <= 80 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value);

export const levelNames: Record<Level, string> = { A1: "مبتدی", A2: "ابتدایی", B1: "متوسط" };
export const skillNames: Record<Skill, string> = {
  listening: "شنیداری",
  speaking: "گفتاری",
  reading: "خواندن",
  writing: "نوشتن",
};
export const faNumber = (n: number) => n.toLocaleString("fa-IR");

export function normalizeAnswer(value: string) {
  return value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?—]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function placementLevel(correct: number, total: number) {
  return correct / total >= 0.8 ? "A1-ready" : "A1";
}
