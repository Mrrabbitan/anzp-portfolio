// Server route that streams the resume PDF.
// Render is fully dynamic (no caching) and runs on the Node runtime so we can read fonts off disk.
// File extension is .tsx (not .ts) because the route directly renders the <ResumeDocument /> JSX
// element — same pattern used by Next.js own next/og ImageResponse routes.

import type { NextRequest } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { ResumeDocument } from "@/lib/pdf/resume-document";
import { ensureFontsRegistered } from "@/lib/pdf/fonts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  ensureFontsRegistered();

  const localeParam = req.nextUrl.searchParams.get("locale");
  const locale: "zh" | "en" = localeParam === "en" ? "en" : "zh";

  const buffer = await renderToBuffer(<ResumeDocument locale={locale} />);
  const filename = `An-Zengping-Resume-${locale}.pdf`;

  // Wrap Node Buffer into Uint8Array so the Web `Response` BodyInit type accepts it.
  const body = new Uint8Array(buffer);

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
