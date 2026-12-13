/**
 * Home-page section: the label sits in the margin on large screens
 * (like a note beside the text) and above the content on small ones.
 * With grain, the section is full width and the content stays on the same measure as the other sections.
 */
export default function HomeSection({
  id,
  label,
  children,
  grain,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  grain?: boolean;
}) {
  const body = (
    <>
      <h2 id={`${id}-label`} className="eyebrow mb-6 lg:sticky lg:top-24 lg:mb-0 lg:self-start lg:pt-2">
        {label}
      </h2>

      <div className="min-w-0">{children}</div>
    </>
  );

  if (grain) {
    return (
      <section id={id} aria-labelledby={`${id}-label`} className="relative scroll-mt-16 border-t border-line">
        <div className="work-ground" aria-hidden="true">
          <div className="hero-ground-grain" />
        </div>
        <div className="relative z-1 mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-10">
          {body}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className="scroll-mt-16 border-t border-line py-14 sm:py-20 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-10"
    >
      {body}
    </section>
  );
}
