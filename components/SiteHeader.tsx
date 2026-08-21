import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function SiteHeader() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
            K
          </span>
          <span className="text-base font-semibold tracking-tight">KhoaMatGoc</span>
        </Link>

        {session?.user && (
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {session.user.name}
            </span>
            {session.user.role === "admin" && (
              <Link
                href="/admin/users"
                className="rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-surface"
              >
                Quản trị
              </Link>
            )}
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
              }}
            >
              <button
                type="submit"
                className="rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-surface"
              >
                Đăng xuất
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
