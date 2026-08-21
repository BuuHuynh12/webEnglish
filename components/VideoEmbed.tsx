export default function VideoEmbed({ driveFileId, title }: { driveFileId: string; title: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black shadow-sm">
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
