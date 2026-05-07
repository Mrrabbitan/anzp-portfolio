"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";

const items = [
  { href: "", key: "home" },
  { href: "/about", key: "about" },
  { href: "/work", key: "work" },
  { href: "/strategies", key: "strategies" },
  { href: "/research", key: "research" },
  { href: "/now", key: "now" },
  { href: "/contact", key: "contact" }
] as const;

export function Nav({ onCmdOpen }: { onCmdOpen?: () => void }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tSite = useTranslations("site");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border bg-bg/70 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-14 items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span className="relative grid h-7 w-7 place-items-center rounded-lg bg-grad-brand text-[10px] font-bold text-white shadow-glow">
            AZP
          </span>
          <span className="hidden sm:inline">
            {tSite("name")} <span className="text-fg-muted">·</span>{" "}
            <span className="text-grad">Quant Decision</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {items.map((it) => {
            const href = `/${locale}${it.href}`;
            const active =
              it.href === ""
                ? pathname === `/${locale}` || pathname === `/${locale}/`
                : pathname?.startsWith(href);
            return (
              <Link
                key={it.key}
                href={href}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm transition-colors",
                  active ? "text-fg" : "text-fg-muted hover:text-fg"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-bg-subtle/80 ring-1 ring-border"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
                {t(it.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open command palette"
            onClick={onCmdOpen}
            className="hidden sm:inline-flex"
          >
            <Command className="h-4 w-4" />
          </Button>
          <LocaleSwitcher />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-bg/90 backdrop-blur-xl"
          >
            <div className="container flex flex-col py-2">
              {items.map((it) => {
                const href = `/${locale}${it.href}`;
                return (
                  <Link
                    key={it.key}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="px-2 py-3 text-sm border-b border-border last:border-0 text-fg-muted hover:text-fg"
                  >
                    {t(it.key)}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
