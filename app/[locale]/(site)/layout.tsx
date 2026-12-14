import SiteShell from "@/components/layout/SiteShell";
import { defaultLocale, isLocale } from "@/lib/i18n";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;

  return <SiteShell locale={locale}>{children}</SiteShell>;
}
