import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import UnderConstruction from "@/components/UnderConstruction";

const PLACEHOLDER_SLUGS = ["smsGateway", "spoola"] as const;

// Only the slugs above exist. Everything else → 404 automatically.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => PLACEHOLDER_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const project = getDictionary(raw).projects.items.find((i) => i.slug === slug);
  return {
    title: project?.name ?? "Under construction",
    robots: { index: false },
  };
}

export default async function PlaceholderProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const project = getDictionary(locale).projects.items.find((i) => i.slug === slug);
  if (!project) notFound();

  return <UnderConstruction locale={locale} project={project} />;
}
