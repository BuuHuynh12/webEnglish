import { redirect } from "next/navigation";
import { auth, isSessionActive } from "@/auth";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNav from "@/components/CourseNav";
import ProgressProvider from "@/components/ProgressProvider";
import { getPublicNavGroups } from "@/lib/course";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!isSessionActive(session)) redirect("/login");

  const groups = getPublicNavGroups();

  return (
    <ProgressProvider>
      <SiteHeader />
      <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-4 lg:items-start">
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-border bg-surface p-3 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
            <CourseNav groups={groups} />
          </div>
        </div>
        <main className="min-w-0 lg:col-span-3">{children}</main>
      </div>
      <SiteFooter />
    </ProgressProvider>
  );
}
