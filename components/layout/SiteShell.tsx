import type { Locale } from "@/lib/i18n";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import PageGround from "@/components/layout/PageGround";

/** Header, footer, and the grained page field used by the main site. */
export default function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageGround />
      <div className="relative z-1 flex min-h-dvh flex-1 flex-col">
        <Navbar locale={locale} />
        <div className="flex flex-1 flex-col overflow-clip">
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer locale={locale} />
        </div>
      </div>
    </>
  );
}
