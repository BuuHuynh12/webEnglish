"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface ProgressContextValue {
  completed: Set<string>;
  loaded: boolean;
  toggle: (key: string) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export default function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/progress")
      .then((res) => (res.ok ? res.json() : { keys: [] }))
      .then((data) => {
        setCompleted(new Set(data.keys ?? []));
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  function toggle(key: string) {
    setCompleted((prev) => {
      const next = new Set(prev);
      const willBeCompleted = !next.has(key);
      if (willBeCompleted) next.add(key);
      else next.delete(key);

      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, completed: willBeCompleted }),
      }).catch(() => {});

      return next;
    });
  }

  return (
    <ProgressContext.Provider value={{ completed, loaded, toggle }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgressContext() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgressContext phải dùng bên trong ProgressProvider");
  return ctx;
}
