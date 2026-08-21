import Link from "next/link";
import type { Lesson } from "@/data/types";
import ProgressBadge from "@/components/ProgressBadge";

export default function LessonListItem({
  categorySlug,
  lesson,
}: {
  categorySlug: string;
  lesson: Lesson;
}) {
  return (
    <Link
      href={`/${categorySlug}/${lesson.slug}`}
      className="flex items-center justify-between gap-4 rounded-lg border border-black/10 px-4 py-3 transition-colors hover:border-black/30 dark:border-white/10 dark:hover:border-white/30"
    >
      <div>
        <h3 className="font-medium">{lesson.title}</h3>
        <p className="text-sm text-black/60 dark:text-white/60">{lesson.sections.length} video</p>
      </div>
      <ProgressBadge sectionIds={lesson.sections.map((s) => s.id)} />
    </Link>
  );
}
