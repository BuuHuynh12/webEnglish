import Link from "next/link";
import type { Category } from "@/data/types";
import { SKILL_LABELS, countSections, getAllSectionIds } from "@/lib/course";
import ProgressBadge from "@/components/ProgressBadge";
import SkillIcon from "@/components/SkillIcon";

export default function CategoryCard({ category }: { category: Category }) {
  const sectionCount = countSections(category.lessons);

  return (
    <Link
      href={`/${category.slug}`}
      className="group flex flex-col gap-3 rounded-xl border border-border bg-background p-5 transition-all hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-primary">
          <SkillIcon skill={category.skill} className="h-4.5 w-4.5" />
        </span>
        <ProgressBadge sectionIds={getAllSectionIds(category.lessons)} />
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground">{SKILL_LABELS[category.skill]}</p>
        <h3 className="mt-0.5 font-semibold text-foreground group-hover:text-primary">
          {category.title.replace(/^\d+\.\s*/, "")}
        </h3>
      </div>
      <p className="text-sm text-muted-foreground">
        {category.lessons.length} bài học · {sectionCount} video
      </p>
    </Link>
  );
}
