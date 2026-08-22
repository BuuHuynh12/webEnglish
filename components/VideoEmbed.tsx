"use client";

export default function VideoEmbed({
  courseSlug,
  categorySlug,
  lessonSlug,
  sectionSlug,
}: {
  courseSlug: string;
  categorySlug: string;
  lessonSlug: string;
  sectionSlug: string;
}) {
  const query = `course=${encodeURIComponent(courseSlug)}&category=${encodeURIComponent(categorySlug)}&lesson=${encodeURIComponent(lessonSlug)}&section=${encodeURIComponent(sectionSlug)}`;

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black shadow-sm">
      {/* No <source type="video/mp4">: these courses mix mp4/webm, so we let the browser use the
          real Content-Type our /api/video route forwards from Drive instead of hardcoding one. */}
      <video
        src={`/api/video?${query}`}
        controls
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        className="h-full w-full"
        preload="metadata"
      />
    </div>
  );
}
