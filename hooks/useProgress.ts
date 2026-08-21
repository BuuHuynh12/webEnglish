"use client";

import { useEffect, useState } from "react";
import { getCompletedCount, isSectionComplete, toggleSectionComplete } from "@/lib/progress";

export function useSectionComplete(sectionId: string) {
  const [loaded, setLoaded] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    setComplete(isSectionComplete(sectionId));
    setLoaded(true);
  }, [sectionId]);

  function toggle() {
    const nowComplete = toggleSectionComplete(sectionId);
    setComplete(nowComplete);
  }

  return { complete, toggle, loaded };
}

export function useProgressCount(sectionIds: string[]) {
  const [loaded, setLoaded] = useState(false);
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    setCompleted(getCompletedCount(sectionIds));
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(",")]);

  return { completed, total: sectionIds.length, loaded };
}
