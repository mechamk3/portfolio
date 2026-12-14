import Link from "next/link";

import type { Dictionary } from "@/content/en";
import type { ProjectItem } from "@/content/types";
import TechIcon from "@/components/TechIcon";

/**
 * One project, in the same card the home page uses.
 * The case-study control links when the project has a slug.
 */
export default function ProjectCard({
  project,
  labels,
  locale,
}: {
  project: ProjectItem;
  labels: Dictionary["projects"];
  locale: string;
}) {
  return (
    <article className="work-card group relative flex h-full w-full min-w-0 flex-col overflow-hidden border border-line bg-surface p-5 shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-line-strong hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 rtl:origin-right motion-reduce:transition-none"
      />
      <p className="text-sm text-ink-3">{project.year}</p>
      <h3 className="mt-3 font-display text-lg font-medium leading-snug tracking-tight text-ink transition-colors duration-500 group-hover:text-accent motion-reduce:transition-none">
        {project.name}
      </h3>
      <p className="mt-3 text-sm leading-6 text-ink-2">{project.tagline}</p>
      <div className="mt-auto flex flex-col pt-6">
        <ul className="flex flex-wrap items-center gap-2">
          {project.stack.map((item) => (
            <li key={item} title={item} className="shrink-0">
              <TechIcon name={item} className="size-6" />
              <span className="sr-only">{item}</span>
            </li>
          ))}
        </ul>
        {project.slug && (
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="group/btn relative mt-5 flex w-full items-center justify-center overflow-hidden border border-line px-4 py-2 text-sm font-medium text-ink transition-colors duration-500 group-hover:border-line-strong motion-reduce:transition-none"
          >
            <span>{labels.caseStudy}</span>
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center bg-accent text-canvas [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-500 ease-out group-hover/btn:[clip-path:inset(0)] rtl:[clip-path:inset(0_0_0_100%)] rtl:group-hover/btn:[clip-path:inset(0)] motion-reduce:transition-none"
            >
              <span>{labels.caseStudy}</span>
            </span>
          </Link>
        )}
      </div>
    </article>
  );
}
