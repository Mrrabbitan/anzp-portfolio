import "./globals.css";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · Senior Product Architect · Quant Decision`,
    template: `%s · ${siteConfig.name}`
  },
  description:
    "Quant-driven product architecture portfolio of An Zengping — LLM agents, factor engineering, and decision products.",
  keywords: [
    "Product Architect",
    "Quant Decision",
    "LLM Agent",
    "Factor Engineering",
    "Strategy Product",
    "An Zengping",
    "安增平",
    "量化决策",
    "产品架构师"
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }]
  },
  icons: { icon: "/favicon.ico" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
