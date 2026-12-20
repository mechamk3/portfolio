import type { Dictionary } from "@/content/en";

function splitName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return { first: name.trim(), last: "" };
  return {
    first: parts.slice(0, -1).join(" "),
    last: parts[parts.length - 1],
  };
}

export default function Hero({ t }: { t: Dictionary }) {
  const { first, last } = splitName(t.home.name);

  return (
    <section id="top">
      <div className="@container relative z-1 mx-auto w-full max-w-[112rem] px-[clamp(1.75rem,5vw,6rem)] pb-20 pt-[3.5cqi] sm:pb-28">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <p className="hero-role hero-rise leading-none text-ink-3">{t.home.role}</p>

            <div className="@container">
              <h1 className="hero-name hero-rise hero-rise-late mt-[1.6cqi] font-display text-ink">
                <span>{first}</span>
                {last ? <span className="text-end">{last}</span> : null}
              </h1>
            </div>
          </div>

          <div
            className="hero-art hero-rise hero-rise-late"
            role="img"
            aria-label={t.home.illustration}
          >
            <p>{t.home.illustration}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
