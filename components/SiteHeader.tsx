import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          KhoaMatGoc
        </Link>
        <span className="text-sm text-black/60 dark:text-white/60">
          Học tiếng Anh từ gốc
        </span>
      </div>
    </header>
  );
}
