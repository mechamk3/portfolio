/**
 * Home-page section: the label sits in the margin on large screens
 * and above the content on small ones.
 * A quiet light on one side, alternating per section, marks the break.
 */
export default function HomeSection({
  id,
  label,
  glow,
  children,
}: {
  id: string;
  label: string;
  glow: "start" | "end";
  children: React.ReactNode;
}) {
  const tone = glow === "start" ? "warm" : "cool";

  return (
    <section id={id} aria-labelledby={`${id}-label`} className="relative scroll-mt-16">
      <div aria-hidden className={`section-glow section-glow-${glow} section-glow-${tone}`} />
      <div className="relative z-1 mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-10">
        <h2 id={`${id}-label`} className="eyebrow mb-6 lg:sticky lg:top-24 lg:mb-0 lg:self-start lg:pt-2">
          {label}
        </h2>

        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
