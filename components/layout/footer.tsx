import { getDictionary, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <footer className="chrome relative border-t">
      <div className="relative z-1 mx-auto flex min-h-16 w-full flex-col justify-center gap-2 px-5 py-4 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-0 lg:px-16">
        <p>{t.footer.rights}</p>
        <p>{locale === "en" ? `v${t.footer.ver}` : t.footer.ver}</p>
      </div>
    </footer>
  );
}
