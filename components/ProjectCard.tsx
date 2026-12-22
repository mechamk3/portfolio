import Link from "next/link";

import type { Dictionary } from "@/content/en";
import type { ProjectItem } from "@/content/types";
import TechIcon from "@/components/TechIcon";
import { ChevronIcon } from "@/components/icons/misc";
import ProjectCover from "@/components/ProjectCover";

/**
 * One project: device-framed cover, a short abstract, and a case-study link
 * when the project has a slug. Same card on the home page and /projects.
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
  const href = project.slug ? `/${locale}/projects/${project.slug}` : undefined;
  const className =
    "group relative flex h-full w-full min-w-0 flex-col overflow-hidden border border-line bg-surface shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-line-strong hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  const inner = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-1 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 rtl:origin-right motion-reduce:transition-none"
      />

      <div className="device-stage">
        <ProjectCover project={project} />
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm text-ink-3">{project.year}</p>
        <h3 className="mt-3 font-display text-lg font-medium leading-snug tracking-tight text-ink transition-colors duration-500 group-hover:text-accent motion-reduce:transition-none">
          {project.name}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink-2">{project.tagline}</p>

        <div className="mt-auto flex flex-col pt-5">
          <ul className="flex flex-wrap items-center gap-2">
            {project.stack.map((item) => (
              <li key={item} title={item} className="shrink-0">
                <TechIcon name={item} className="size-6" />
                <span className="sr-only">{item}</span>
              </li>
            ))}
          </ul>

          {href ? (
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors duration-300 group-hover:text-accent">
              {labels.caseStudy}
              <ChevronIcon className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none" />
            </span>
          ) : (
            <span className="mt-5 text-sm text-ink-3">{labels.comingSoon}</span>
          )}
        </div>
      </div>
    </>
  );

  if (href) {
    return (
      <article className="flex h-full min-w-0">
        <Link href={href} className={className}>
          {inner}
        </Link>
      </article>
    );
  }

  return <article className={className}>{inner}</article>;
}
