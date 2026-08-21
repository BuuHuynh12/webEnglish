import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExerciseList from "@/components/ExerciseList";
import { getLesson } from "@/lib/course";
import { getAllExerciseLessonKeys, getExercisesForLesson } from "@/lib/exercises";

export function generateStaticParams() {
  return getAllExerciseLessonKeys().map(({ categorySlug, lessonSlug }) => ({
    category: categorySlug,
    lesson: lessonSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; lesson: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(categorySlug, lessonSlug);
  if (!found) return {};
  return { title: `Luyện tập — ${found.lesson.title} — KhoaMatGoc` };
}

export default async function PracticePage({
  params,
}: {
  params: Promise<{ category: string; lesson: string }>;
}) {
  const { category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(categorySlug, lessonSlug);
  const exerciseSet = getExercisesForLesson(categorySlug, lessonSlug);
  if (!found || !exerciseSet) notFound();
  const { category, lesson } = found;

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: category.title, href: `/${category.slug}` },
          { label: lesson.title, href: `/${category.slug}/${lesson.slug}` },
          { label: "Luyện tập" },
        ]}
      />

      <div className="border-b border-border pb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Luyện tập: {lesson.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {exerciseSet.exercises.length} câu hỏi — làm ngay sau khi xem xong video.
        </p>
      </div>

      <ExerciseList exercises={exerciseSet.exercises} />
    </div>
  );
}
