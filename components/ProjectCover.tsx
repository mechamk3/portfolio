import Image from "next/image";

import type { ProjectDevice, ProjectItem } from "@/content/types";

/**
 * Cover of a project card: the real device-framed shot when `cover` is set,
 * otherwise a laptop, phone, or both — matching the eventual photo.
 */
export default function ProjectCover({ project }: { project: ProjectItem }) {
  const device: ProjectDevice = project.device ?? "laptop";

  if (project.cover) {
    return (
      <Image
        src={project.cover}
        alt=""
        fill
        sizes="(min-width: 72rem) 360px, (min-width: 42rem) 50vw, 100vw"
        className="object-contain p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:p-6"
      />
    );
  }

  return (
    <div aria-hidden className={`device-frame device-frame-${device}`}>
      {device !== "mobile" && (
        <Laptop>
          <AbstractUi slug={project.slug} />
        </Laptop>
      )}
      {device !== "laptop" && (
        <Phone>
          <AbstractUi slug={project.slug} compact={device === "both"} />
        </Phone>
      )}
    </div>
  );
}

function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <div className="device-laptop">
      <div className="device-laptop-lid">
        <div className="device-screen">{children}</div>
      </div>
      <div className="device-laptop-base">
        <span className="device-laptop-notch" />
      </div>
    </div>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="device-phone">
      <span className="device-phone-ear" />
      <div className="device-screen">{children}</div>
      <span className="device-phone-bar" />
    </div>
  );
}

/** Tiny, non-literal UI sketch so each placeholder feels like a product, not an empty box. */
function AbstractUi({ slug, compact = false }: { slug?: string; compact?: boolean }) {
  if (slug === "smsGateway") {
    return (
      <div className="flex h-full flex-col gap-[6%] bg-[#12151c] p-[8%]">
        <div className="flex items-center gap-[4%]">
          <span className="size-[10%] rounded-full bg-accent/70" />
          <span className="h-[7%] w-[42%] rounded-sm bg-white/15" />
        </div>
        <span className="ms-auto h-[18%] w-[62%] rounded-sm bg-accent/25" />
        <span className="h-[18%] w-[70%] rounded-sm bg-white/10" />
        <span className="ms-auto h-[18%] w-[50%] rounded-sm bg-accent/20" />
        <span className="mt-auto h-[12%] rounded-sm bg-white/10" />
      </div>
    );
  }

  if (slug === "spoola") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-[7%] bg-[#12151c] px-[12%]">
        <span className={`rounded-sm bg-accent/30 ${compact ? "aspect-square w-[52%]" : "aspect-square w-[38%]"}`} />
        <span className="h-[6%] w-full rounded-full bg-white/10">
          <span className="block h-full w-[55%] rounded-full bg-accent/70" />
        </span>
        <div className="flex w-[70%] items-center justify-between">
          <span className="size-[10%] rounded-full bg-white/12" />
          <span className="size-[16%] rounded-full bg-accent/80" />
          <span className="size-[10%] rounded-full bg-white/12" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full bg-[#12151c]">
      <div className="flex w-[18%] flex-col gap-[8%] border-e border-white/10 p-[5%]">
        <span className="h-[8%] rounded-sm bg-accent/80" />
        <span className="h-[8%] rounded-sm bg-white/12" />
        <span className="h-[8%] rounded-sm bg-white/12" />
        <span className="h-[8%] rounded-sm bg-white/12" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[8%] p-[6%]">
        <span className="h-[10%] w-[44%] rounded-sm bg-white/14" />
        <div className="grid grid-cols-3 gap-[6%]">
          <span className="aspect-[5/3] rounded-sm bg-accent/25" />
          <span className="aspect-[5/3] rounded-sm bg-white/10" />
          <span className="aspect-[5/3] rounded-sm bg-white/10" />
        </div>
        <span className="h-[8%] rounded-sm bg-white/[0.08]" />
        <span className="h-[8%] w-[82%] rounded-sm bg-white/[0.08]" />
        <span className="h-[8%] w-[70%] rounded-sm bg-white/[0.08]" />
      </div>
    </div>
  );
}
