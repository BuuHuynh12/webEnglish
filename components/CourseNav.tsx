"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Level, PublicCategory, PublicSection } from "@/data/types";
import { LEVEL_LABELS, SKILL_LABELS, getPublicLearningPlan } from "@/lib/course";
import { useSectionComplete } from "@/hooks/useProgress";
import SkillIcon from "@/components/SkillIcon";

function NavSectionLink({
  basePath,
  categorySlug,
  lessonSlug,
  section,
  active,
}: {
  basePath: string;
  categorySlug: string;
  lessonSlug: string;
  section: PublicSection;
  active: boolean;
}) {
  const { complete, loaded } = useSectionComplete(section.key);

  return (
    <Link
      href={`${basePath}/${categorySlug}/${lessonSlug}/${section.slug}`}
      className={`flex items-start gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
        active
          ? "bg-accent-soft font-medium text-primary"
          : "text-muted-foreground hover:bg-white hover:text-foreground"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 shrink-0 text-xs ${loaded && complete ? "text-success" : ""}`}
      >
        {loaded && complete ? "✓" : "○"}
      </span>
      <span>{section.title}</span>
    </Link>
  );
}

function lessonKey(categorySlug: string, lessonSlug: string) {
  return `${categorySlug}/${lessonSlug}`;
}

export default function CourseNav({
  basePath,
  groups,
}: {
  basePath: string;
  groups: { level: Level; categories: PublicCategory[] }[];
}) {
  const pathname = usePathname();
  const relativePath = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname;
  const segments = relativePath.split("/").filter(Boolean);
  const activeCategorySlug = segments[0];
  const activeLessonSlug = segments[1];
  const activeSectionSlug = segments[2];

  const nonEmptyGroups = groups.filter((g) => g.categories.length > 0);

  const activeLevel = nonEmptyGroups.find((g) =>
    g.categories.some((c) => c.slug === activeCategorySlug)
  )?.level;

  const [expandedLevels, setExpandedLevels] = useState<Set<Level>>(
    () => new Set(activeLevel ? [activeLevel] : [nonEmptyGroups[0]?.level])
  );
  const [expandedLessons, setExpandedLessons] = useState<Set<string>>(
    () =>
      new Set(
        activeCategorySlug && activeLessonSlug
          ? [lessonKey(activeCategorySlug, activeLessonSlug)]
          : []
      )
  );

  useEffect(() => {
    if (activeLevel) {
      setExpandedLevels((prev) => (prev.has(activeLevel) ? prev : new Set(prev).add(activeLevel)));
    }
    if (activeCategorySlug && activeLessonSlug) {
      const key = lessonKey(activeCategorySlug, activeLessonSlug);
      setExpandedLessons((prev) => (prev.has(key) ? prev : new Set(prev).add(key)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategorySlug, activeLessonSlug, activeLevel]);

  function toggleLevel(level: Level) {
    setExpandedLevels((prev) => {
      const next = new Set(prev);
      if (next.has(level)) next.delete(level);
      else next.add(level);
      return next;
    });
  }

  function toggleLesson(key: string) {
    setExpandedLessons((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  const showLevelHeader = nonEmptyGroups.length > 1;

  return (
    <nav className="flex flex-col gap-1">
      {nonEmptyGroups.map((group) => {
        const levelOpen = !showLevelHeader || expandedLevels.has(group.level);
        const plan = getPublicLearningPlan(group.categories);

        return (
          <div key={group.level}>
            {showLevelHeader && (
              <button
                type="button"
                onClick={() => toggleLevel(group.level)}
                className="flex w-full items-center justify-between rounded-md px-2 py-2 text-sm font-semibold text-foreground hover:bg-white"
              >
                Lộ trình {LEVEL_LABELS[group.level]}
                <span aria-hidden="true" className="text-muted-foreground">
                  {levelOpen ? "▾" : "▸"}
                </span>
              </button>
            )}

            {levelOpen && (
              <div className="ml-1 flex flex-col gap-0.5 border-l border-border pl-2">
                {plan.map(({ step, category, lesson }) => {
                  const key = lessonKey(category.slug, lesson.slug);
                  const isActive = lesson.slug === activeLessonSlug && category.slug === activeCategorySlug;
                  const isOpen = expandedLessons.has(key);

                  return (
                    <div key={key}>
                      <button
                        type="button"
                        onClick={() => toggleLesson(key)}
                        className={`flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left hover:bg-white ${
                          isActive ? "bg-accent-soft" : ""
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 text-[10px] font-medium text-muted-foreground">
                          {step}
                        </span>
                        <SkillIcon
                          skill={category.skill}
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] text-muted-foreground">
                            {SKILL_LABELS[category.skill]}
                          </span>
                          <span
                            className={`block truncate text-sm font-medium ${
                              isActive ? "text-primary" : "text-foreground"
                            }`}
                          >
                            {lesson.title}
                          </span>
                        </span>
                        <span aria-hidden="true" className="mt-0.5 shrink-0 text-muted-foreground">
                          {isOpen ? "▾" : "▸"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="ml-1 flex flex-col gap-0.5 border-l border-border py-1 pl-4">
                          {lesson.sections.length === 0 ? (
                            <p className="px-2 py-1 text-xs text-muted-foreground/60">Chưa có video</p>
                          ) : (
                            lesson.sections.map((section) => (
                              <NavSectionLink
                                key={section.slug}
                                basePath={basePath}
                                categorySlug={category.slug}
                                lessonSlug={lesson.slug}
                                section={section}
                                active={section.slug === activeSectionSlug && isActive}
                              />
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
