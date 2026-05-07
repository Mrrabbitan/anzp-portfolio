import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/data/site";
import { research } from "@/lib/data/research";

export const revalidate = 3600;

export function GET() {
  const items = research
    .filter((r) => r.status === "published")
    .map(
      (r) => `<item>
  <title><![CDATA[${r.title.zh} / ${r.title.en}]]></title>
  <link>${siteConfig.url}/zh/research/${r.slug}</link>
  <guid isPermaLink="true">${siteConfig.url}/zh/research/${r.slug}</guid>
  <pubDate>${new Date(r.date).toUTCString()}</pubDate>
  <description><![CDATA[${r.description.zh}]]></description>
</item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${siteConfig.name} · Research Notes</title>
    <link>${siteConfig.url}</link>
    <description>Quant Decision · LLM Agents · Factor Engineering · Product Architecture</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600"
    }
  });
}
