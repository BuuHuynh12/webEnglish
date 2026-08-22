import { redirect } from "next/navigation";
import { auth, isSessionActive } from "@/auth";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!isSessionActive(session)) redirect("/login");

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
