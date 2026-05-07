// Centralized font registration for the @react-pdf/renderer pipeline.
// Run-once guard so Next.js dev hot-reloads don't double-register and warn.

import { Font } from "@react-pdf/renderer";
import path from "node:path";

let registered = false;

export function ensureFontsRegistered() {
  if (registered) return;

  const regular = path.join(process.cwd(), "public/fonts/NotoSansCJKsc-Regular.otf");
  const bold = path.join(process.cwd(), "public/fonts/NotoSansCJKsc-Bold.otf");

  Font.register({
    family: "NotoSansSC",
    fonts: [
      { src: regular, fontWeight: "normal" },
      { src: bold, fontWeight: "bold" },
    ],
  });

  // CJK has no concept of word-break / hyphenation — pass words through unchanged.
  Font.registerHyphenationCallback((word) => [word]);

  registered = true;
}
