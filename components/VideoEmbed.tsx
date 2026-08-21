"use client";

export default function VideoEmbed({
  categorySlug,
  lessonSlug,
  sectionSlug,
}: {
  categorySlug: string;
  lessonSlug: string;
  sectionSlug: string;
}) {
  const query = `category=${encodeURIComponent(categorySlug)}&lesson=${encodeURIComponent(lessonSlug)}&section=${encodeURIComponent(sectionSlug)}`;

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black shadow-sm">
      <video
        controls
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        className="h-full w-full"
        preload="metadata"
      >
        <source src={`/api/video?${query}`} type="video/mp4" />
      </video>
    </div>
  );
}
