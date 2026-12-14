import type { Metadata } from "next";
import { fontClassName } from "@/lib/fonts";

import { defaultLocale, getDictionary, isLocale, localeStaticParams } from "@/lib/i18n";
import RememberLocale from "@/components/RememberLocale";
import ThemeProvider from "@/components/providers/ThemeProvider";
import "../globals.css";

export function generateStaticParams() {
  return localeStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", fa: "/fa" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  // An unknown segment such as /abc still matches this layout. Don't call
  // notFound() here: this file is the root layout, and that call skips our
  // 404 and throws under `output: "export"`. The page renders the 404 instead.
  const locale = isLocale(raw) ? raw : defaultLocale;
  const isFa = locale === "fa";

  return (
    <html
      lang={locale}
      dir={isFa ? "rtl" : "ltr"}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={fontClassName}
    >
      <body
        className={`relative flex min-h-dvh flex-col bg-canvas text-ink antialiased ${isFa ? "font-fa" : "font-sans"}`}
      >
        <ThemeProvider>
          <RememberLocale locale={raw} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}