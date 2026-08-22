import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExerciseList from "@/components/ExerciseList";
import { getLesson } from "@/lib/course";
import { getExercisesForLesson } from "@/lib/exercises";
import { getCourseMeta } from "@/lib/courses-registry";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string; category: string; lesson: string }>;
}): Promise<Metadata> {
  const { course, category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(course, categorySlug, lessonSlug);
  if (!found) return {};
  return { title: `Luyện tập — ${found.lesson.title} — KhoaMatGoc` };
}

export default async function PracticePage({
  params,
}: {
  params: Promise<{ language: string; track: string; course: string; category: string; lesson: string }>;
}) {
  const { language, track, course, category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(course, categorySlug, lessonSlug);
  const exerciseSet = getExercisesForLesson(course, categorySlug, lessonSlug);
  const courseMeta = getCourseMeta(course);
  if (!found || !exerciseSet || !courseMeta) notFound();
  const { category, lesson } = found;

  const basePath = `/${language}/${track}/${course}`;

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: courseMeta.title, href: basePath },
          { label: category.title, href: `${basePath}/${category.slug}` },
          { label: lesson.title, href: `${basePath}/${category.slug}/${lesson.slug}` },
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
