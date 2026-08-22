import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";

const LANGUAGE_TITLES: Record<string, string> = {
  "tieng-anh": "Tiếng Anh",
  "tieng-trung": "Tiếng Trung",
};

const TRACKS = [
  { slug: "ielts", title: "IELTS", description: "Luyện thi IELTS theo lộ trình", available: true },
  { slug: "toeic", title: "TOEIC", description: "Sắp ra mắt", available: false },
];

export default async function TrackPickerPage({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;
  const languageTitle = LANGUAGE_TITLES[language];
  if (!languageTitle) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={[{ label: "Trang chủ", href: "/" }, { label: languageTitle }]} />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Bạn muốn ôn luyện kỳ thi nào?</h1>
        <p className="mt-1 text-sm text-muted-foreground">{languageTitle}</p>
      </div>

      {language !== "tieng-anh" ? (
        <p className="text-sm text-muted-foreground">Đang cập nhật nội dung cho {languageTitle}...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TRACKS.map((track) =>
            track.available ? (
              <Link
                key={track.slug}
                href={`/${language}/${track.slug}`}
                className="flex flex-col gap-1 rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <h2 className="text-lg font-semibold text-foreground">{track.title}</h2>
                <p className="text-sm text-muted-foreground">{track.description}</p>
              </Link>
            ) : (
              <div
                key={track.slug}
                className="flex cursor-not-allowed flex-col gap-1 rounded-xl border border-border bg-surface p-6 opacity-50"
              >
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-foreground">{track.title}</h2>
                  <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    Sắp ra mắt
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{track.description}</p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
