import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";
import { strategies } from "@/lib/data/strategies";
import { research } from "@/lib/data/research";
import { locales } from "@/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const pages = ["", "/about", "/work", "/strategies", "/research", "/now", "/uses", "/contact", "/resume"];
  const staticEntries = locales.flatMap((locale) =>
    pages.map((p) => ({ url: `${base}/${locale}${p}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }))
  );
  const strategyEntries = locales.flatMap((locale) =>
    strategies.map((s) => ({ url: `${base}/${locale}/strategies/${s.slug}`, lastModified: new Date(s.date), priority: 0.8 }))
  );
  const researchEntries = locales.flatMap((locale) =>
    research.map((r) => ({ url: `${base}/${locale}/research/${r.slug}`, lastModified: new Date(r.date), priority: 0.6 }))
  );
  return [...staticEntries, ...strategyEntries, ...researchEntries];
}
