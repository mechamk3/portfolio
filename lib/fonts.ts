// Persian: Dana (regular, medium, demibold, bold, black).
// English: Poppins, self-hosted (fonts/poppins). Same family as afraw.ir.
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

const poppins = localFont({
  src: [
    { path: "../fonts/poppins/Poppins-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins/Poppins-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins/Poppins-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins/Poppins-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  // Keep the Arial fallback out of the stack so Persian glyphs skip Poppins and land on Dana.
  adjustFontFallback: false,
  // Latin letters, digits, and the punctuation those strings use. Persian letters,
  // ZWNJ, and « » stay on Dana.
  declarations: [{
    prop: "unicode-range",
    value: "U+0000-00AA, U+00AC-00BA, U+00BC-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-200B, U+200E-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  }],
});

/** Put on <html>: loads each family and exposes its CSS variable. */
export const fontClassName = `${dana.variable} ${poppins.variable}`;
