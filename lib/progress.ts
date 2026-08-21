const STORAGE_KEY = "khoamatgoc:completed";

function readCompletedIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((id): id is string => typeof id === "string"));
  } catch {
    return new Set();
  }
}

function writeCompletedIds(ids: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage errors (e.g. private browsing, quota).
  }
}

export function isSectionComplete(sectionId: string): boolean {
  return readCompletedIds().has(sectionId);
}

export function toggleSectionComplete(sectionId: string): boolean {
  const ids = readCompletedIds();
  const nowComplete = !ids.has(sectionId);
  if (nowComplete) {
    ids.add(sectionId);
  } else {
    ids.delete(sectionId);
  }
  writeCompletedIds(ids);
  return nowComplete;
}

export function getCompletedSet(): Set<string> {
  return readCompletedIds();
}

export function getCompletedCount(sectionIds: string[]): number {
  const completed = readCompletedIds();
  return sectionIds.filter((id) => completed.has(id)).length;
}
