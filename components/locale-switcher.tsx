"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { locales } from "@/i18n";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const next = locales.find((l) => l !== locale) ?? "en";

  const switchTo = (l: string) => {
    if (!pathname) return;
    const segments = pathname.split("/");
    segments[1] = l;
    router.push(segments.join("/") || `/${l}`);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch language"
      onClick={() => switchTo(next)}
      title={next === "en" ? "Switch to English" : "切换到中文"}
    >
      <Languages className="h-4 w-4" />
    </Button>
  );
}
