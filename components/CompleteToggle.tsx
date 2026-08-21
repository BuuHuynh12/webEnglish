"use client";

import { useSectionComplete } from "@/hooks/useProgress";

export default function CompleteToggle({ sectionId }: { sectionId: string }) {
  const { complete, toggle, loaded } = useSectionComplete(sectionId);

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!loaded}
      className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
        complete
          ? "bg-green-600 text-white hover:bg-green-700"
          : "bg-black/10 text-black hover:bg-black/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
      }`}
    >
      <span aria-hidden="true">{complete ? "✓" : "○"}</span>
      {complete ? "Đã hoàn thành" : "Đánh dấu đã học"}
    </button>
  );
}
