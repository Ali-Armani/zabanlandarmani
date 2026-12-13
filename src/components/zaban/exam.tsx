import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "./shell";
import { faNumber } from "@/features/learning/content";
import type {
  ExamQuestion,
  ExamSkill,
  GradeResult,
  PublicExam,
  QuestionReview,
} from "@/features/learning/exams";
import {
  SCORE_SCALE,
  answeredItems,
  hasEnoughAnswers,
  toTwenty,
  type ExamResponses,
  type QuestionResponse,
} from "@/features/learning/exam-scoring";
import { gradeExam } from "@/lib/content.functions";
import { speak } from "@/features/learning/browser-speech";
import { useLearning } from "@/features/learning/store";
import squirrel from "@/assets/zaban-squirrel.webp";

const PERSIAN_CHARS = /[\u0600-\u06FF]/;
const dirOf = (text: string) => (PERSIAN_CHARS.test(text) ? "rtl" : "ltr");
const MAX_PLAYS = 2;
const skillNames: Record<ExamSkill, string> = {
  written: "کتبی",
  listening: "شنیداری",
  speaking: "گفتاری (خودارزیابی)",
};

// "A: Hello!" is read aloud as "Hello!": the speaker labels are only for reading.
const spoken = (lines: readonly string[]) =>
  lines.map((line) => line.replace(/^[A-Z]:\s*/, "")).join(" ");

// The server expects plain objects with text keys. It never receives anything but the learner's
// own answers; correct answers are only ever sent the other way, after grading.
const withTextKeys = <T,>(record: Record<number, T> | undefined) =>
  record ? (Object.fromEntries(Object.entries(record)) as Record<string, T>) : undefined;
const toPayload = (responses: ExamResponses) =>
  Object.fromEntries(
    Object.entries(responses).flatMap(([number, response]) =>
      response
        ? [
            [
              number,
              {
                answers: withTextKeys(response.answers),
                order: response.order,
                rubric: withTextKeys(response.rubric),
              },
            ],
          ]
        : [],
    ),
  );

interface ExamPlayerProps {
  exam: PublicExam;
  lessonTitle: string;
}

export function ExamPlayer({ exam, lessonTitle }: ExamPlayerProps) {
  // -1 is the start screen, 0..n-1 are the questions, n is the result screen.
  const [step, setStep] = useState(-1);
  const [responses, setResponses] = useState<ExamResponses>({});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [noAudio, setNoAudio] = useState<number[]>([]);
  const learning = useLearning();
  const [grading, setGrading] = useState<"idle" | "loading" | "error">("idle");
  const [result, setResult] = useState<GradeResult | null>(null);
  const total = exam.questions.length;
  const question = exam.questions[step];
  const finished = step >= total;

  function patch(number: number, change: (old: QuestionResponse) => QuestionResponse) {
    setResponses((all) => ({ ...all, [number]: change(all[number] ?? {}) }));
  }
  function play(number: number, key: string, text: string) {
    if ((plays[key] ?? 0) >= MAX_PLAYS) return;
    if (!speak(text)) {
      setNoAudio((list) => (list.includes(number) ? list : [...list, number]));
      return;
    }
    setPlays((all) => ({ ...all, [key]: (all[key] ?? 0) + 1 }));
  }
  function restart() {
    setResponses({});
    setPlays({});
    setNoAudio([]);
    setResult(null);
    setGrading("idle");
    setStep(-1);
  }

  const excluded = new Set(noAudio);
  const answers = answeredItems(exam, responses, excluded);
  const enough = hasEnoughAnswers(exam, responses, excluded);
  const score = result ? toTwenty(result.auto.earned, result.auto.max) : 0;
  const interpretation = result
    ? exam.interpretation.find((item) => item.key === result.interpretationKey)
    : undefined;

  // Marking happens on the server, which holds the answer keys.
  async function grade() {
    setGrading("loading");
    try {
      setResult(
        await gradeExam({
          data: { lessonId: exam.lessonId, responses: toPayload(responses), excluded: noAudio },
        }),
      );
      setGrading("idle");
    } catch {
      setGrading("error");
    }
  }
  function finish() {
    // The lesson is completed (its points added once) only when at least half of the items were
    // answered. Right or wrong does not matter, and it does not depend on the server.
    if (enough) learning.complete(exam.lessonId);
    setResult(null);
    setStep(total);
    void grade();
  }

  return (
    <Shell>
      <div className="lesson-player">
        <div className="flex justify-between mb-5">
          <Button variant="ghost" asChild>
            <Link to="/lesson/$lessonId" params={{ lessonId: exam.lessonId }}>
              <ArrowRight />
              برگشت به درس
            </Link>
          </Button>
        </div>
        <span className="pill">آزمون پایان درس · {exam.level}</span>
        <h1 className="page-heading mt-3">{lessonTitle}</h1>
        {step >= 0 && (
          <>
            <div className="flex justify-between text-xs text-muted-foreground my-4">
              <span>
                {finished
                  ? "آزمون تمام شد"
                  : `سؤال ${faNumber(step + 1)} از ${faNumber(total)}`}
              </span>
              <span>{question ? skillNames[question.skill] : ""}</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.min(100, (Math.min(step, total) / total) * 100)}%` }}
              />
            </div>
          </>
        )}
        <section className="learning-sheet">
          {step === -1 ? (
            <>
              <h2>آمادهٔ آزمون هستی؟</h2>
              <p>{exam.description}</p>
              <div className="english-example" dir="ltr">
                <div>{exam.title}</div>
              </div>
              <p className="text-sm text-muted-foreground">
                {faNumber(total)} سؤال · زمان پیشنهادی: {exam.suggestedMinutes}
              </p>
              <ul className="list-disc pr-5 mt-4 text-sm leading-8">
                {exam.learnerInstructions.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="text-sm leading-8 mt-4">
                نمرهٔ آزمون از {faNumber(SCORE_SCALE)} است و فقط از سؤال‌های کتبی و شنیداری حساب
                می‌شود. در سؤال‌های گفتاری، بلند صحبت می‌کنی و بعد خودت را ارزیابی می‌کنی. برای
                سؤال‌های شنیداری صدای دستگاهت را روشن کن؛ هر صدا فقط {faNumber(MAX_PLAYS)} بار
                پخش می‌شود.
              </p>
              <p className="text-sm leading-8 mt-2">
                برای ثبت درس در پیشرفتت، باید به حداقل نیمی از سؤال‌ها پاسخ بدهی؛ درست یا غلط
                بودن پاسخ‌ها مهم نیست.
              </p>
              <Button className="mt-6" onClick={() => setStep(0)}>
                شروع آزمون <ArrowLeft />
              </Button>
            </>
          ) : question ? (
            <QuestionView
              question={question}
              response={responses[question.number] ?? {}}
              patch={(change) => patch(question.number, change)}
              plays={plays}
              audioFailed={noAudio.includes(question.number)}
              play={(key, text) => play(question.number, key, text)}
              onPrevious={step > 0 ? () => setStep(step - 1) : undefined}
              onNext={() => (step === total - 1 ? finish() : setStep(step + 1))}
              isLast={step === total - 1}
            />
          ) : (
            <div>
              <div className="text-center">
                <img
                  src={squirrel}
                  className="w-40 h-40 object-contain mx-auto"
                  alt="سنجاب خوشحال"
                  width={1024}
                  height={1024}
                />
                <h2>آزمون را تمام کردی!</h2>
              </div>
              {enough ? (
                <p role="status" className="feedback">
                  درس در پیشرفتت ثبت شد. 🌱
                </p>
              ) : (
                <div role="status" className="feedback error">
                  <p>
                    فقط به {faNumber(answers.answered)} از {faNumber(answers.total)} سؤال پاسخ دادی.
                    برای ثبت درس، حداقل نیمی از سؤال‌ها را پاسخ بده.
                  </p>
                  <Button className="mt-3" onClick={() => setStep(0)}>
                    <ArrowRight />
                    برگرد و پاسخ بده
                  </Button>
                </div>
              )}
              {grading === "loading" && (
                <p role="status" className="feedback">
                  در حال محاسبهٔ نمره…
                </p>
              )}
              {grading === "error" && (
                <div role="status" className="feedback error">
                  <p>نمره محاسبه نشد. اتصال اینترنت را بررسی کن و دوباره امتحان کن.</p>
                  <Button className="mt-3" onClick={() => void grade()}>
                    محاسبهٔ دوباره
                  </Button>
                </div>
              )}
              {result && (
                <>
                  <div className="text-center my-6">
                    <p className="text-sm text-muted-foreground">نمرهٔ آزمون (کتبی و شنیداری)</p>
                    <p className="text-4xl font-bold">
                      {faNumber(score)} <span className="text-lg">از {faNumber(SCORE_SCALE)}</span>
                    </p>
                  </div>
                  <div className="grid gap-3 mb-4">
                    {(["written", "listening", "speaking"] as const).map((skill) => (
                      <div key={skill} className="flex justify-between border-b py-3 text-sm">
                        <strong>{skillNames[skill]}</strong>
                        <span>
                          {result.bySkill[skill].max > 0
                            ? `${faNumber(toTwenty(result.bySkill[skill].earned, result.bySkill[skill].max))} از ${faNumber(SCORE_SCALE)}`
                            : "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">
                    نمره‌ها از {faNumber(SCORE_SCALE)} هستند و به نزدیک‌ترین نیم نمره گرد می‌شوند.
                    خودارزیابی گفتاری در نمرهٔ آزمون حساب نمی‌شود.
                  </p>
                  {noAudio.length > 0 && (
                    <p role="status" className="feedback">
                      پخش صدا در این مرورگر ممکن نشد؛ سؤال‌های شنیداری در نمره حساب نشدند.
                    </p>
                  )}
                  {interpretation && (
                    <div className="feedback">
                      <strong>{interpretation.heading}</strong>
                      <p className="mt-2 text-sm">{interpretation.text}</p>
                    </div>
                  )}
                  <h3 className="font-bold mt-8 mb-3">مرور پاسخ‌ها</h3>
                  {exam.questions
                    .filter((q) => q.skill !== "speaking")
                    .map((q) => (
                      <ReviewQuestion
                        key={q.number}
                        question={q}
                        response={responses[q.number] ?? {}}
                        review={result.review.find((r) => r.number === q.number)}
                      />
                    ))}
                </>
              )}
              <div className="flex gap-3 justify-center mt-8 flex-wrap">
                <Button onClick={restart}>
                  <RotateCcw />
                  دوباره امتحان کن
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/lesson/$lessonId" params={{ lessonId: exam.lessonId }}>
                    مرور درس
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/vocabulary">مرور واژه‌ها</Link>
                </Button>
              </div>
            </div>
          )}
        </section>
      </div>
    </Shell>
  );
}

interface QuestionViewProps {
  question: ExamQuestion;
  response: QuestionResponse;
  patch: (change: (old: QuestionResponse) => QuestionResponse) => void;
  plays: Record<string, number>;
  audioFailed: boolean;
  play: (key: string, text: string) => void;
  onPrevious?: () => void;
  onNext: () => void;
  isLast: boolean;
}

function QuestionView({
  question,
  response,
  patch,
  plays,
  audioFailed,
  play,
  onPrevious,
  onNext,
  isLast,
}: QuestionViewProps) {
  const setAnswer = (index: number, value: string) =>
    patch((old) => ({ ...old, answers: { ...old.answers, [index]: value } }));
  const script = question.teacherScript ?? [];

  return (
    <>
      <span className="pill mb-4">{skillNames[question.skill]}</span>
      <h2>
        {faNumber(question.number)}. {question.title}
      </h2>
      <p>{question.instructions}</p>

      {question.skill === "listening" && (
        <div className="my-4">
          {audioFailed ? (
            <>
              <p role="status" className="feedback">
                پخش صدا در این مرورگر پشتیبانی نمی‌شود. متن در زیر آمده و این سؤال در نمره حساب
                نمی‌شود.
              </p>
              <div className="english-example" dir="ltr">
                {script.map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </div>
            </>
          ) : question.scriptMode === "perItem" ? (
            <div className="flex gap-3 flex-wrap">
              {script.map((line, index) => {
                const key = `${question.number}-${index}`;
                const used = plays[key] ?? 0;
                return (
                  <Button
                    key={key}
                    variant="outline"
                    disabled={used >= MAX_PLAYS}
                    onClick={() => play(key, spoken([line]))}
                  >
                    <Volume2 />
                    صدای {faNumber(index + 1)} ({faNumber(MAX_PLAYS - used)} بار مانده)
                  </Button>
                );
              })}
            </div>
          ) : (
            (() => {
              const key = `${question.number}-all`;
              const used = plays[key] ?? 0;
              return (
                <Button
                  variant="outline"
                  disabled={used >= MAX_PLAYS}
                  onClick={() => play(key, spoken(script))}
                >
                  <Volume2 />
                  پخش مکالمه ({faNumber(MAX_PLAYS - used)} بار مانده)
                </Button>
              );
            })()
          )}
        </div>
      )}

      {question.type === "speaking" ? (
        <>
          <div className="english-example">
            {question.items.map((item, index) => (
              <div key={index} dir={dirOf(item.prompt)}>
                {item.prompt}
              </div>
            ))}
          </div>
          <fieldset className="mt-4">
            <legend className="font-bold mb-2">بعد از اینکه بلند صحبت کردی، خودت را ارزیابی کن</legend>
            {question.rubric?.map((criterion, index) => (
              <label key={index} className="flex items-center gap-3 py-2 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(response.rubric?.[index])}
                  onChange={(e) =>
                    patch((old) => ({
                      ...old,
                      rubric: { ...old.rubric, [index]: e.target.checked },
                    }))
                  }
                />
                <span>
                  {criterion.criterion} ({faNumber(criterion.points)} نمره)
                </span>
              </label>
            ))}
          </fieldset>
        </>
      ) : question.type === "order" ? (
        <OrderItems question={question} response={response} patch={patch} />
      ) : question.type === "fill" ? (
        <div className="grid gap-5 mt-4">
          {question.items.map((item, index) => (
            <label key={index} className="grid gap-2">
              <span dir={dirOf(item.prompt)}>
                {faNumber(index + 1)}. {item.prompt}
              </span>
              <input
                className="form-field"
                dir="ltr"
                aria-label={`پاسخ ${faNumber(index + 1)}`}
                value={response.answers?.[index] ?? ""}
                onChange={(e) => setAnswer(index, e.target.value)}
              />
            </label>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 mt-4">
          {question.items.map((item, index) => (
            <div key={index}>
              <p dir={dirOf(item.prompt)} className="font-bold mb-3">
                {faNumber(index + 1)}. {item.prompt}
              </p>
              <div className="grid gap-3">
                {item.options?.map((option) => {
                  const selected = response.answers?.[index] === option;
                  return (
                    <Button
                      key={option}
                      type="button"
                      variant={selected ? "secondary" : "outline"}
                      className="answer-option"
                      aria-pressed={selected}
                      dir={dirOf(option)}
                      onClick={() => setAnswer(index, option)}
                    >
                      {option}
                    </Button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between mt-8">
        {onPrevious ? (
          <Button variant="outline" onClick={onPrevious}>
            <ArrowRight />
            قبلی
          </Button>
        ) : (
          <span />
        )}
        <Button onClick={onNext}>
          {isLast ? "پایان آزمون" : "بعدی"} {isLast ? <CheckCircle2 /> : <ArrowLeft />}
        </Button>
      </div>
    </>
  );
}

function OrderItems({
  question,
  response,
  patch,
}: {
  question: ExamQuestion;
  response: QuestionResponse;
  patch: QuestionViewProps["patch"];
}) {
  const order = response.order ?? [];
  return (
    <>
      <div dir="ltr" className="grid gap-3 mt-4">
        {question.items.map((item, index) => {
          const position = order.indexOf(index);
          return (
            <Button
              key={index}
              type="button"
              variant={position >= 0 ? "secondary" : "outline"}
              className="answer-option"
              disabled={position >= 0}
              onClick={() => patch((old) => ({ ...old, order: [...(old.order ?? []), index] }))}
            >
              {position >= 0 && <span className="pill">{faNumber(position + 1)}</span>}
              {item.prompt}
            </Button>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        جمله‌ها را به ترتیب مکالمه لمس کن؛ عدد کنار هر جمله جای آن را نشان می‌دهد.
      </p>
      <Button
        variant="ghost"
        className="mt-2"
        disabled={order.length === 0}
        onClick={() => patch((old) => ({ ...old, order: [] }))}
      >
        <RotateCcw />
        پاک کردن ترتیب
      </Button>
    </>
  );
}

function ReviewQuestion({
  question,
  response,
  review,
}: {
  question: ExamQuestion;
  response: QuestionResponse;
  review: QuestionReview | undefined;
}) {
  if (!review) return null;
  return (
    <div className="border-b py-4">
      <div className="flex justify-between text-sm font-bold">
        <span>
          {faNumber(question.number)}. {question.title}
        </span>
        <span>
          {review.skipped
            ? "حساب نشد"
            : question.type === "order"
              ? review.correctItems[0]
                ? "درست"
                : "نادرست"
              : `${faNumber(review.correctItems.filter(Boolean).length)} از ${faNumber(question.items.length)} درست`}
        </span>
      </div>
      {question.type === "order" ? (
        <div className="text-sm mt-2" dir="ltr">
          <div className={review.correctItems[0] ? "" : "text-destructive"}>
            {review.correctItems[0] ? "✓" : "✗"}{" "}
            {review.answerOrder?.map((i) => question.items[i]?.prompt).join("  →  ")}
          </div>
        </div>
      ) : (
        question.items.map((item, index) => {
          const ok = review.correctItems[index];
          const given = response.answers?.[index];
          const expected = review.correctAnswers[index] ?? "";
          return (
            <div key={index} className="text-sm mt-2">
              <div dir={dirOf(item.prompt)}>
                {faNumber(index + 1)}. {item.prompt}
              </div>
              <div dir={dirOf(expected)} className={ok ? "" : "text-destructive"}>
                {ok ? "✓" : "✗"} {expected}
                {!ok && given ? ` (پاسخ تو: ${given})` : ""}
              </div>
            </div>
          );
        })
      )}
      {review.teacherNote && (
        <p className="text-xs text-muted-foreground mt-2">{review.teacherNote}</p>
      )}
    </div>
  );
}
