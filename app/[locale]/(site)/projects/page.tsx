import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDictionary, isLocale, localeStaticParams } from "@/lib/i18n";
import ProjectCard from "@/components/ProjectCard";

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
  return { title: t.projects.meta.title, description: t.projects.meta.description };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <main>
      <section aria-labelledby="projects-label" className="relative">
        <div aria-hidden className="section-glow section-glow-end section-glow-cool" />
        <div className="relative z-1 mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-10">
          <p id="projects-label" className="eyebrow mb-6 lg:sticky lg:top-24 lg:mb-0 lg:self-start lg:pt-2">
            {t.projects.label}
          </p>

          <div className="min-w-0">
            <h1 className="font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
              {t.projects.heading}
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-8 text-ink-2">{t.projects.intro}</p>

            <div className="@container mt-10">
              <ul className="grid gap-4 @[54rem]:grid-cols-3">
                {t.projects.items.map((project) => (
                  <li key={project.name} className="flex min-w-0">
                    <ProjectCard project={project} labels={t.projects} locale={locale} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
