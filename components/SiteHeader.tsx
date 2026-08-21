import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
            K
          </span>
          <span className="text-base font-semibold tracking-tight">KhoaMatGoc</span>
        </Link>
        <span className="hidden text-sm text-muted-foreground sm:inline">
          Học tiếng Anh từ gốc
        </span>
      </div>
    </header>
  );
}
