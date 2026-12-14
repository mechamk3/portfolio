import Link from "next/link";

import StatusPage from "@/components/StatusPage";
import { getDictionary, type Locale } from "@/lib/i18n";

/** The one 404 screen. Every missing route renders this. */
export default function NotFoundScreen({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <StatusPage>
      <p className="font-display text-8xl font-medium tracking-tight text-ink sm:text-9xl">
        {t.notFound.code}
      </p>

      <p className="mt-5 max-w-sm text-balance text-lg leading-8 text-ink-2">{t.notFound.text}</p>

      <Link href={`/${locale}`} className="btn btn-primary mt-10">
        {t.notFound.home}
      </Link>
    </StatusPage>
  );
}
