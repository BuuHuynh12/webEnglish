import { redirect } from "next/navigation";
import Link from "next/link";
import { auth, isSessionActive } from "@/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!isSessionActive(session)) redirect("/login");
  if (session!.user.role !== "admin") redirect("/");

  return (
    <div className="mx-auto flex min-h-full w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
            K
          </span>
          <span className="text-base font-semibold tracking-tight">KhoaMatGoc — Quản trị</span>
        </Link>
        <Link href="/" className="text-sm font-medium text-primary hover:underline">
          ← Về trang học
        </Link>
      </div>
      {children}
    </div>
  );
}
