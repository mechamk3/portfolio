import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

export const LOCALE_COOKIE = "locale";

/** Locale segment in a pathname, if the address names one. */
export function localeFromPathname(pathname: string): Locale | null {
  const match = pathname.split("/").find((part) => isLocale(part));
  return match ?? null;
}

export function readLocaleCookie(cookieHeader: string): Locale | null {
  const raw = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${LOCALE_COOKIE}=`))
    ?.slice(LOCALE_COOKIE.length + 1);
  return raw && isLocale(raw) ? raw : null;
}

export function writeLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;samesite=lax`;
}

function localeFromReferrer(): Locale | null {
  if (!document.referrer) return null;
  try {
    return localeFromPathname(new URL(document.referrer).pathname);
  } catch {
    return null;
  }
}

/**
 * Language for a page whose address may not include /en or /fa.
 * The address wins, then the language of the site the visitor was just using.
 */
export function preferredClientLocale(): Locale {
  return (
    localeFromPathname(window.location.pathname) ??
    readLocaleCookie(document.cookie) ??
    localeFromReferrer() ??
    defaultLocale
  );
}

export function applyLocaleToDocument(locale: Locale) {
  const root = document.documentElement;
  const fa = locale === "fa";
  root.lang = locale;
  root.dir = fa ? "rtl" : "ltr";
  root.classList.remove("font-fa", "font-sans");
  root.classList.add(fa ? "font-fa" : "font-sans");
}
