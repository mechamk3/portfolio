import { headers } from "next/headers";
import NotFoundScreen from "@/components/NotFoundScreen";
import { defaultLocale, getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { readLocaleCookie } from "@/lib/locale-preference";

async function resolveLocale(): Promise<Locale> {
  try {
    const h = await headers();
    const tagged = h.get("x-locale") ?? "";
    if (isLocale(tagged)) return tagged;
    const saved = readLocaleCookie(h.get("cookie") ?? "");
    if (saved) return saved;
  } catch {
    // no request scope during build-time prerender → fall back
  }
  return defaultLocale;
}

export async function generateMetadata() {
  const t = getDictionary(await resolveLocale());
  return { title: t.notFound.code, robots: { index: false } };
}

export default async function NotFound() {
  return <NotFoundScreen locale={await resolveLocale()} />;
}
