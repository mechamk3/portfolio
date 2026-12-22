/**
 * Home-page section: a small kicker (accent dash + name) marks the chapter;
 * the heading of the panel then carries the content.
 */
export default function HomeSection({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="relative scroll-mt-16">
      <div className="relative z-1 mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id={`${id}-label`} className="section-kicker">
          <svg className="section-kicker-dash" width="22" height="5" viewBox="0 0 22 5" aria-hidden>
            <rect x="1" y="1" width="20" height="3" rx="1" />
          </svg>
          {label}
        </h2>

        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
