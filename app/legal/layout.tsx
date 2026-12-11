import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 lg:px-8">
        {children}
      </div>
      <SiteFooter />
    </main>
  );
}
