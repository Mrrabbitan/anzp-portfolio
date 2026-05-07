"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { Section } from "@/components/ui/section";

export default function NotFound() {
  const locale = useLocale();
  return (
    <Section>
      <div className="mx-auto max-w-md text-center">
        <div className="num text-display-lg text-grad">404</div>
        <p className="mt-4 text-fg-muted">Page not found.</p>
        <Link
          href={`/${locale}`}
          className="mt-6 inline-flex items-center rounded-full border border-border bg-bg-subtle/60 px-4 py-2 text-sm hover:border-border-strong"
        >
          ← Home
        </Link>
      </div>
    </Section>
  );
}
