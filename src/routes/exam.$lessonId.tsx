import { createFileRoute, notFound } from "@tanstack/react-router";
import { ExamPlayer } from "@/components/zaban/exam";
import { metadata } from "@/components/zaban/shell";
import { isLessonId } from "@/features/learning/content";
import { getExam, getLesson } from "@/lib/content.functions";
export const Route = createFileRoute("/exam/$lessonId")({
  loader: async ({ params }) => {
    if (!isLessonId(params.lessonId)) throw notFound();
    const [exam, lesson] = await Promise.all([
      getExam({ data: { lessonId: params.lessonId } }),
      getLesson({ data: { id: params.lessonId } }),
    ]);
    if (!exam || !lesson) throw notFound();
    return { exam, lessonTitle: lesson.title };
  },
  head: ({ loaderData }) =>
    metadata(
      loaderData ? `آزمون ${loaderData.lessonTitle}` : "آزمون پیدا نشد",
      "آزمون پایان درس انگلیسی زبان‌لند",
    ),
  component: ExamRoute,
});
function ExamRoute() {
  const { exam, lessonTitle } = Route.useLoaderData();
  return <ExamPlayer key={exam.lessonId} exam={exam} lessonTitle={lessonTitle} />;
}
