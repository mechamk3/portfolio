// Persian: Dana (regular, medium, demibold, bold, black).
// English: Clash Display, self-hosted from Fontshare (fonts/clash-display).
import localFont from "next/font/local";

const dana = localFont({
  src: [
    { path: "../fonts/dana/dana-regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/dana/dana-medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/dana/dana-demibold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/dana/dana-bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/dana/dana-black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-dana",
  display: "swap",
});

const clash = localFont({
  src: [
    { path: "../fonts/clash-display/ClashDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/clash-display/ClashDisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/clash-display/ClashDisplay-Semibold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/clash-display/ClashDisplay-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
});

/** Put on <html>: loads each family and exposes its CSS variable. */
export const fontClassName = `${dana.variable} ${clash.variable}`;
