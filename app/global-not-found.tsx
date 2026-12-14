import type { Metadata } from "next";
import "./globals.css";
import { fontClassName } from "@/lib/fonts";
import GlobalNotFoundContent from "@/components/GlobalNotFoundContent";
import ThemeProvider from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: "404 - Not Found",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${fontClassName} font-fa`}
    >
      <body className="relative flex min-h-dvh flex-col bg-canvas text-ink antialiased">
        <ThemeProvider>
          <GlobalNotFoundContent />
        </ThemeProvider>
      </body>
    </html>
  );
}
