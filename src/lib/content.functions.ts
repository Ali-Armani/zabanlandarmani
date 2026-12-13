// Server functions: the only code that talks to Supabase. They run on the server; the browser
// calls them like normal functions and receives plain data. Answer keys and the explanation of
// answers are read here with the private key and only ever returned after the learner has
// answered.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  isLessonId,
  normalizeAnswer,
  type ActivityCheck,
  type Catalog,
  type LessonDetail,
  type LessonSummary,
  type PublicActivity,
  type Vocabulary,
} from "@/features/learning/content";
import type {
  ExamLike,
  ExamQuestion,
  ExamSkill,
  GradeResult,
  InterpretationKey,
  PublicExam,
} from "@/features/learning/exams";
import {
  pickInterpretationKey,
  scoreExam,
  scoreQuestion,
  type ExamResponses,
} from "@/features/learning/exam-scoring";
import { adminClient, cached, publicClient, unwrap } from "./supabase.server";

const CACHE_MS = 60_000;
const lessonIdSchema = z.string().max(80).refine(isLessonId, "Invalid lesson id");
const textKey = z.string().regex(/^\d{1,3}$/);

interface LessonRow extends LessonSummary {
  explanation: string;
  examples: string[] | null;
  task: string;
}
interface VocabularyRow extends Vocabulary {
  lesson_id: string;
  position: number;
}
interface ActivityRow {
  position: number;
  kind: PublicActivity["kind"];
  prompt: string;
  options: string[] | null;
  display_text: string | null;
}

const toVocabulary = (row: VocabularyRow): Vocabulary => ({
  word: row.word,
  meaning: row.meaning,
  example: row.example,
  chunk: row.chunk,
});

// ---------------------------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------------------------

/** Lesson list and vocabulary notebook for the whole site (no lesson texts, no answers). */
export const getCatalog = createServerFn({ method: "GET" }).handler(() =>
  cached("catalog", CACHE_MS, async (): Promise<Catalog> => {
    const db = publicClient();
    const [lessonResult, vocabularyResult] = await Promise.all([
      db
        .from("lessons")
        .select("id, level, position, title, description, icon, skill")
        .order("level")
        .order("position"),
      db.from("lesson_vocabulary").select("lesson_id, position, word, meaning, example, chunk"),
    ]);
    const lessons = (unwrap(lessonResult, "catalog lessons") ?? []) as unknown as (LessonSummary & {
      position: number;
    })[];
    const words = (unwrap(vocabularyResult, "catalog vocabulary") ?? []) as unknown as VocabularyRow[];

    // One entry per word; when a word is in several lessons, the later lesson wins.
    const unique = new Map<string, Vocabulary>();
    for (const lesson of lessons) {
      words
        .filter((row) => row.lesson_id === lesson.id)
        .sort((a, b) => a.position - b.position)
        .forEach((row) => unique.set(row.word, toVocabulary(row)));
    }
    return {
      lessons: lessons.map(({ id, level, title, description, icon, skill }) => ({
        id,
        level,
        title,
        description,
        icon,
        skill,
      })),
      vocabulary: [...unique.values()],
    };
  }),
);

/** One lesson with its text and practice steps. The answers are not included. */
export const getLesson = createServerFn({ method: "GET" })
  .validator(z.object({ id: lessonIdSchema }))
  .handler(({ data }) =>
    cached(`lesson:${data.id}`, CACHE_MS, async (): Promise<LessonDetail | null> => {
      const db = publicClient();
      const lesson = unwrap(
        await db
          .from("lessons")
          .select("id, level, title, description, icon, skill, explanation, examples, task")
          .eq("id", data.id)
          .maybeSingle(),
        "lesson",
      ) as unknown as LessonRow | null;
      if (!lesson) return null;

      const [vocabularyResult, activityResult, examResult] = await Promise.all([
        db
          .from("lesson_vocabulary")
          .select("lesson_id, position, word, meaning, example, chunk")
          .eq("lesson_id", data.id)
          .order("position"),
        db
          .from("lesson_activities")
          .select("position, kind, prompt, options, display_text")
          .eq("lesson_id", data.id)
          .order("position"),
        db.from("exams").select("lesson_id").eq("lesson_id", data.id).maybeSingle(),
      ]);
      const vocabulary = (unwrap(vocabularyResult, "lesson vocabulary") ??
        []) as unknown as VocabularyRow[];
      const activities = (unwrap(activityResult, "lesson activities") ??
        []) as unknown as ActivityRow[];
      const exam = unwrap(examResult, "lesson exam");

      return {
        id: lesson.id,
        level: lesson.level,
        title: lesson.title,
        description: lesson.description,
        icon: lesson.icon,
        skill: lesson.skill,
        explanation: lesson.explanation,
        examples: lesson.examples ?? [],
        task: lesson.task,
        vocabulary: vocabulary.map(toVocabulary),
        activities: activities.map((row) => ({
          position: row.position,
          kind: row.kind,
          prompt: row.prompt,
          ...(row.options ? { options: row.options } : {}),
          ...(row.display_text ? { displayText: row.display_text } : {}),
        })),
        hasExam: Boolean(exam),
      };
    }),
  );

/** Checks one practice answer. The right answer is sent back only when the answer was wrong. */
export const checkActivity = createServerFn({ method: "POST" })
  .validator(
    z.object({
      lessonId: lessonIdSchema,
      position: z.number().int().min(1).max(50),
      answer: z.string().max(500),
    }),
  )
  .handler(async ({ data }): Promise<ActivityCheck> => {
    // The step must belong to a published lesson; Row Level Security on the public table
    // decides what "published" means.
    const visible = unwrap(
      await publicClient()
        .from("lesson_activities")
        .select("position")
        .eq("lesson_id", data.lessonId)
        .eq("position", data.position)
        .maybeSingle(),
      "activity lookup",
    );
    if (!visible) throw new Error("Not found");

    const key = unwrap(
      await adminClient()
        .from("lesson_activity_keys")
        .select("answer, feedback")
        .eq("lesson_id", data.lessonId)
        .eq("position", data.position)
        .maybeSingle(),
      "activity key",
    ) as unknown as { answer: string; feedback: string } | null;
    if (!key) throw new Error("Not found");

    const correct = normalizeAnswer(data.answer) === normalizeAnswer(key.answer);
    return { correct, feedback: key.feedback, expected: correct ? null : key.answer };
  });

// ---------------------------------------------------------------------------------------------
// Exams
// ---------------------------------------------------------------------------------------------

interface ExamRow {
  lesson_id: string;
  title: string;
  level: PublicExam["level"];
  suggested_minutes: string;
  description: string;
  learner_instructions: string[] | null;
  interpretation: { key: InterpretationKey; heading: string; text: string }[] | null;
}
interface QuestionRow {
  number: number;
  skill: ExamSkill;
  type: ExamQuestion["type"];
  title: string;
  points: number | string;
  instructions: string;
  script_mode: ExamQuestion["scriptMode"] | null;
  teacher_script: string[] | null;
}
interface ItemRow {
  question_number: number;
  position: number;
  prompt: string;
  options: string[] | null;
}
interface RubricRow {
  question_number: number;
  position: number;
  criterion: string;
  points: number | string;
}

async function loadPublicExam(lessonId: string): Promise<PublicExam | null> {
  return cached(`exam:${lessonId}`, CACHE_MS, async () => {
    const db = publicClient();
    const exam = unwrap(
      await db
        .from("exams")
        .select(
          "lesson_id, title, level, suggested_minutes, description, learner_instructions, interpretation",
        )
        .eq("lesson_id", lessonId)
        .maybeSingle(),
      "exam",
    ) as unknown as ExamRow | null;
    if (!exam) return null;

    const [questionResult, itemResult, rubricResult] = await Promise.all([
      db
        .from("exam_questions")
        .select("number, skill, type, title, points, instructions, script_mode, teacher_script")
        .eq("lesson_id", lessonId)
        .order("number"),
      db
        .from("exam_items")
        .select("question_number, position, prompt, options")
        .eq("lesson_id", lessonId)
        .order("question_number")
        .order("position"),
      db
        .from("exam_rubric")
        .select("question_number, position, criterion, points")
        .eq("lesson_id", lessonId)
        .order("question_number")
        .order("position"),
    ]);
    const questions = (unwrap(questionResult, "exam questions") ?? []) as unknown as QuestionRow[];
    const items = (unwrap(itemResult, "exam items") ?? []) as unknown as ItemRow[];
    const rubric = (unwrap(rubricResult, "exam rubric") ?? []) as unknown as RubricRow[];

    return {
      lessonId: exam.lesson_id,
      title: exam.title,
      level: exam.level,
      suggestedMinutes: exam.suggested_minutes,
      description: exam.description,
      learnerInstructions: exam.learner_instructions ?? [],
      interpretation: exam.interpretation ?? [],
      questions: questions.map((q): ExamQuestion => {
        const criteria = rubric.filter((r) => r.question_number === q.number);
        return {
          number: q.number,
          skill: q.skill,
          type: q.type,
          title: q.title,
          points: Number(q.points),
          instructions: q.instructions,
          items: items
            .filter((item) => item.question_number === q.number)
            .map((item) => ({
              prompt: item.prompt,
              ...(item.options ? { options: item.options } : {}),
            })),
          ...(q.script_mode ? { scriptMode: q.script_mode } : {}),
          ...(q.teacher_script ? { teacherScript: q.teacher_script } : {}),
          ...(criteria.length
            ? {
                rubric: criteria.map((r) => ({
                  criterion: r.criterion,
                  points: Number(r.points),
                })),
              }
            : {}),
        };
      }),
    };
  });
}

/** The exam as the learner may see it: questions and options, but no answers. */
export const getExam = createServerFn({ method: "GET" })
  .validator(z.object({ lessonId: lessonIdSchema }))
  .handler(({ data }) => loadPublicExam(data.lessonId));

const responsesSchema = z.record(
  textKey,
  z.object({
    answers: z.record(textKey, z.string().max(300)).optional(),
    order: z.array(z.number().int().min(0).max(50)).max(50).optional(),
    rubric: z.record(textKey, z.boolean()).optional(),
  }),
);

interface ParsedResponse {
  answers?: Record<string, string>;
  order?: number[];
  rubric?: Record<string, boolean>;
}

const numberKeys = <T>(record: Record<string, T> | undefined): Record<number, T> | undefined =>
  record
    ? Object.fromEntries(Object.entries(record).map(([key, value]) => [Number(key), value]))
    : undefined;

/**
 * Marks an exam. The answer keys are read here with the private key; the browser receives the
 * scores and, after submitting, the right answers for review.
 */
export const gradeExam = createServerFn({ method: "POST" })
  .validator(
    z.object({
      lessonId: lessonIdSchema,
      responses: responsesSchema,
      excluded: z.array(z.number().int().min(1).max(200)).max(200),
    }),
  )
  .handler(async ({ data }): Promise<GradeResult> => {
    const publicExam = await loadPublicExam(data.lessonId);
    if (!publicExam) throw new Error("Not found");

    const admin = adminClient();
    const [itemKeyResult, questionKeyResult] = await Promise.all([
      admin
        .from("exam_item_keys")
        .select("question_number, position, answer")
        .eq("lesson_id", data.lessonId),
      admin
        .from("exam_question_keys")
        .select("question_number, answer_order, teacher_note")
        .eq("lesson_id", data.lessonId),
    ]);
    const itemKeys = (unwrap(itemKeyResult, "exam item keys") ?? []) as unknown as {
      question_number: number;
      position: number;
      answer: string;
    }[];
    const questionKeys = (unwrap(questionKeyResult, "exam question keys") ??
      []) as unknown as {
      question_number: number;
      answer_order: number[] | null;
      teacher_note: string | null;
    }[];

    // The same exam, now with the answers filled in (this copy never leaves the server).
    const exam: ExamLike = {
      questions: publicExam.questions.map((q) => {
        const questionKey = questionKeys.find((k) => k.question_number === q.number);
        return {
          ...q,
          items: q.items.map((item, index) => ({
            ...item,
            answer: itemKeys.find((k) => k.question_number === q.number && k.position === index + 1)
              ?.answer,
          })),
          // The database counts item positions from 1, the scoring code counts from 0.
          answerOrder: questionKey?.answer_order?.map((position) => position - 1),
          teacherNote: questionKey?.teacher_note ?? undefined,
        };
      }),
    };

    const responses: ExamResponses = Object.fromEntries(
      Object.entries(data.responses as Record<string, ParsedResponse>).map(([number, response]) => [
        Number(number),
        {
          answers: numberKeys(response.answers),
          order: response.order,
          rubric: numberKeys(response.rubric),
        },
      ]),
    );
    const excluded = new Set<number>(data.excluded as number[]);
    const { bySkill, auto } = scoreExam(exam, responses, excluded);

    return {
      bySkill,
      auto,
      interpretationKey: pickInterpretationKey(bySkill),
      review: exam.questions
        .filter((q) => q.skill !== "speaking")
        .map((q) => {
          const result = scoreQuestion(q, responses[q.number]);
          return {
            number: q.number,
            earned: result.earned,
            max: result.max,
            correctItems: result.correctItems,
            correctAnswers: q.items.map((item) => item.answer ?? null),
            answerOrder: q.answerOrder ? [...q.answerOrder] : null,
            teacherNote: q.teacherNote ?? null,
            skipped: excluded.has(q.number),
          };
        }),
    };
  });
