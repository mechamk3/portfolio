"use client";

import { useEffect, useState } from "react";

import NotFoundScreen from "@/components/NotFoundScreen";
import StatusPage from "@/components/StatusPage";
import type { Locale } from "@/lib/i18n";
import { applyLocaleToDocument, preferredClientLocale, writeLocaleCookie } from "@/lib/locale-preference";

export default function GlobalNotFoundContent() {
  const [locale, setLocale] = useState<Locale | null>(null);

  useEffect(() => {
    const next = preferredClientLocale();
    writeLocaleCookie(next);
    applyLocaleToDocument(next);
    setLocale(next);
  }, []);

  // The static shell has no language. Wait until the address, or the site
  // the visitor came from, says which one to use.
  if (!locale) return <StatusPage />;

  return <NotFoundScreen locale={locale} />;
}
