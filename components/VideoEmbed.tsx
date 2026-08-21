export default function VideoEmbed({ driveFileId, title }: { driveFileId: string; title: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg border border-black/10 bg-black dark:border-white/10">
      <iframe
        src={`https://drive.google.com/file/d/${driveFileId}/preview`}
        title={title}
        allow="autoplay"
        loading="lazy"
        className="h-full w-full"
      />
    </div>
  );
}
