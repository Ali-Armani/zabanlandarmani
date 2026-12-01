import { createFileRoute, notFound } from "@tanstack/react-router";
import { ExamPlayer } from "@/components/zaban/exam";
import { findLesson } from "@/components/zaban/lesson-player";
import { examFor } from "@/features/learning/exams";
import { metadata } from "@/components/zaban/shell";
export const Route = createFileRoute("/exam/$lessonId")({
  loader: ({ params }) => {
    const exam = examFor(params.lessonId);
    const lesson = findLesson(params.lessonId);
    if (!exam || !lesson) throw notFound();
    // Only ids and titles go through the loader; the exam itself is read in the component.
    return { lessonId: lesson.id, title: lesson.title };
  },
  head: ({ loaderData }) =>
    metadata(
      loaderData ? `آزمون ${loaderData.title}` : "آزمون پیدا نشد",
      "آزمون پایان درس انگلیسی زبان‌لند",
    ),
  component: ExamRoute,
});
function ExamRoute() {
  const { lessonId, title } = Route.useLoaderData();
  const exam = examFor(lessonId);
  if (!exam) return null;
  return <ExamPlayer key={lessonId} exam={exam} lessonTitle={title} />;
}
