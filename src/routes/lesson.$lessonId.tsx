import { createFileRoute, notFound } from "@tanstack/react-router";
import { LessonPlayer } from "@/components/zaban/lesson-player";
import { metadata } from "@/components/zaban/shell";
import { isLessonId } from "@/features/learning/content";
import { getLesson } from "@/lib/content.functions";
export const Route = createFileRoute("/lesson/$lessonId")({
  loader: async ({ params }) => {
    if (!isLessonId(params.lessonId)) throw notFound();
    const lesson = await getLesson({ data: { id: params.lessonId } });
    if (!lesson) throw notFound();
    return lesson;
  },
  head: ({ loaderData }) =>
    metadata(
      loaderData?.title ?? "درس پیدا نشد",
      loaderData?.description || "درس‌های انگلیسی زبان‌لند",
    ),
  component: LessonPage,
});
function LessonPage() {
  const lesson = Route.useLoaderData();
  return <LessonPlayer key={lesson.id} lesson={lesson} />;
}
