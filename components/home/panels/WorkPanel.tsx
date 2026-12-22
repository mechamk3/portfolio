import Link from "next/link";

import { ChevronIcon } from "@/components/icons/misc";
import ProjectCard from "@/components/ProjectCard";

import type { PanelProps } from "./types";

export default function WorkPanel({ t, locale }: PanelProps) {
  const items = t.projects.items.slice(0, 3);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-display text-2xl font-medium leading-tight tracking-tight text-ink sm:text-[1.65rem]">
          {t.projects.heading}
        </p>
        <Link
          href={`/${locale}/projects`}
          className="group/view inline-flex items-center gap-1.5 text-sm text-ink-2 transition-colors hover:text-accent"
        >
          {t.projects.viewAll}
          <ChevronIcon className="transition-transform duration-300 ease-out group-hover/view:translate-x-0.5 rtl:group-hover/view:-translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      </div>

      <div className="@container mt-8">
        <ul className="grid gap-5 @[38rem]:grid-cols-2 @[62rem]:grid-cols-3">
          {items.map((project) => (
            <li key={project.name} className="flex min-w-0">
              <ProjectCard project={project} labels={t.projects} locale={locale} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
