import PageGround from "@/components/layout/PageGround";

type StatusPageProps = {
  children?: React.ReactNode;
  className?: string;
};

/**
 * Full-viewport status screen (unfinished page, missing route).
 * Same grain and light as the main pages, without the site header or footer.
 */
export default function StatusPage({
  children = null,
  className = "",
}: StatusPageProps) {
  return (
    <div className="relative flex min-h-dvh flex-1 flex-col">
      <PageGround />
      <main className="relative z-1 flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div aria-hidden className="section-glow section-glow-start section-glow-warm" />
        <div className={`animate-rise relative z-1 flex flex-col items-center ${className}`}>
          {children}
        </div>
      </main>
    </div>
  );
}