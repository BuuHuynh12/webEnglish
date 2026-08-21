import Link from "next/link";
import type { Category } from "@/data/types";
import { SKILL_LABELS, countSections, getAllSectionIds } from "@/lib/course";
import ProgressBadge from "@/components/ProgressBadge";

export default function CategoryCard({ category }: { category: Category }) {
  const sectionCount = countSections(category.lessons);

  return (
    <Link
      href={`/${category.slug}`}
      className="flex flex-col gap-2 rounded-lg border border-black/10 p-4 transition-colors hover:border-black/30 dark:border-white/10 dark:hover:border-white/30"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-black/70 dark:bg-white/10 dark:text-white/70">
          {SKILL_LABELS[category.skill]}
        </span>
        <ProgressBadge sectionIds={getAllSectionIds(category.lessons)} />
      </div>
      <h3 className="font-medium">{category.title.replace(/^\d+\.\s*/, "")}</h3>
      <p className="text-sm text-black/60 dark:text-white/60">
        {category.lessons.length} bài học · {sectionCount} video
      </p>
    </Link>
  );
}
