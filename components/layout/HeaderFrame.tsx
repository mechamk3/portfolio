"use client";

import { useEffect, useState } from "react";

/** Sits in the page at the top. Once the page moves, it picks up a surface and a hairline. */
export default function HeaderFrame({ children }: { children: React.ReactNode }) {
  const [raised, setRaised] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 8;
      setRaised((current) => (current === next ? current : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 motion-reduce:transition-none ${
        raised ? "chrome" : "border-transparent bg-transparent"
      }`}
    >
      {children}
    </header>
  );
}
