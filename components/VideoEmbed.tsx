"use client";

import { useEffect, useState } from "react";

export default function VideoEmbed({
  categorySlug,
  lessonSlug,
  sectionSlug,
  title,
  useProxy = false,
}: {
  categorySlug: string;
  lessonSlug: string;
  sectionSlug: string;
  title: string;
  /** Pilot mode: stream video bytes through our own server instead of embedding Google's iframe player. */
  useProxy?: boolean;
}) {
  const [driveFileId, setDriveFileId] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const query = `category=${encodeURIComponent(categorySlug)}&lesson=${encodeURIComponent(lessonSlug)}&section=${encodeURIComponent(sectionSlug)}`;

  useEffect(() => {
    if (useProxy) return;
    let cancelled = false;
    setDriveFileId(null);
    setError(false);

    fetch(`/api/video-src?${query}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!cancelled) setDriveFileId(data.driveFileId);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categorySlug, lessonSlug, sectionSlug, useProxy]);

  if (useProxy) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black shadow-sm">
        <video controls className="h-full w-full" preload="metadata">
          <source src={`/api/video?${query}`} type="video/mp4" />
        </video>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black shadow-sm">
      {driveFileId ? (
        <>
          <iframe
            src={`https://drive.google.com/file/d/${driveFileId}/preview`}
            title={title}
            allow="autoplay"
            loading="lazy"
            className="h-full w-full"
          />
          {/* Chặn click vào nút "mở trong cửa sổ mới" của Google Drive ở góc trên phải */}
          <div className="absolute right-0 top-0 h-12 w-16" aria-hidden="true" />
        </>
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sm text-white/60">
          {error ? "Không tải được video." : "Đang tải video..."}
        </div>
      )}
    </div>
  );
}
