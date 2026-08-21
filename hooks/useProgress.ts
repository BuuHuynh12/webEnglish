"use client";

import { useProgressContext } from "@/components/ProgressProvider";

export function useSectionComplete(sectionId: string) {
  const { completed, loaded, toggle } = useProgressContext();
  return {
    complete: completed.has(sectionId),
    toggle: () => toggle(sectionId),
    loaded,
  };
}

export function useProgressCount(sectionIds: string[]) {
  const { completed, loaded } = useProgressContext();
  const total = sectionIds.length;
  const done = sectionIds.filter((id) => completed.has(id)).length;
  return { completed: done, total, loaded };
}
