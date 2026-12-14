"use client";

import { useEffect } from "react";

import { isLocale } from "@/lib/i18n";
import { writeLocaleCookie } from "@/lib/locale-preference";

/** Remember which language version of the site the visitor is on. */
export default function RememberLocale({ locale }: { locale: string }) {
  useEffect(() => {
    if (isLocale(locale)) writeLocaleCookie(locale);
  }, [locale]);

  return null;
}
