"use client";

import * as React from "react";
import { Command } from "cmdk";
import { useRouter, usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import {
  Home,
  User,
  Briefcase,
  Layers,
  BookOpen,
  Activity,
  Wrench,
  Mail,
  FileText,
  Sun,
  Moon,
  Languages
} from "lucide-react";
import { strategies } from "@/lib/data/strategies";
import { research } from "@/lib/data/research";
import { locales } from "@/i18n";

export function CommandPalette({
  open,
  setOpen
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const t = useTranslations("cmd");
  const tNav = useTranslations("nav");

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const navs = [
    { key: "home", href: `/${locale}`, icon: Home },
    { key: "about", href: `/${locale}/about`, icon: User },
    { key: "work", href: `/${locale}/work`, icon: Briefcase },
    { key: "strategies", href: `/${locale}/strategies`, icon: Layers },
    { key: "research", href: `/${locale}/research`, icon: BookOpen },
    { key: "now", href: `/${locale}/now`, icon: Activity },
    { key: "uses", href: `/${locale}/uses`, icon: Wrench },
    { key: "contact", href: `/${locale}/contact`, icon: Mail },
    { key: "resume", href: `/${locale}/resume`, icon: FileText }
  ] as const;

  const isDark = (resolvedTheme ?? theme) === "dark";
  const otherLocale = locales.find((l) => l !== locale) ?? "en";

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Command palette"
        className="fixed left-1/2 top-[20%] z-50 w-[92vw] max-w-xl -translate-x-1/2 rounded-2xl border border-border bg-bg-elevated shadow-glow"
      >
        <Command.Input
          placeholder={t("placeholder")}
          className="w-full border-b border-border bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-fg-subtle"
        />
        <Command.List className="max-h-[60vh] overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-fg-muted">
            No results.
          </Command.Empty>

          <Command.Group heading={t("navHeading")} className="cmd-group">
            {navs.map(({ key, href, icon: Icon }) => (
              <Command.Item
                key={href}
                value={`nav-${key}`}
                onSelect={() => go(href)}
                className="cmd-item"
              >
                <Icon className="h-4 w-4 text-fg-muted" />
                <span>{tNav(key as any)}</span>
                <span className="ml-auto text-xs text-fg-subtle">{href.replace(`/${locale}`, "/")}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Strategies" className="cmd-group">
            {strategies.slice(0, 6).map((s) => (
              <Command.Item
                key={s.slug}
                value={`strategy-${s.slug}-${s.title.zh} ${s.title.en}`}
                onSelect={() => go(`/${locale}/strategies/${s.slug}`)}
                className="cmd-item"
              >
                <Layers className="h-4 w-4 text-fg-muted" />
                <span>{(s.title as any)[locale]}</span>
                <span className="ml-auto text-[10px] text-fg-subtle">{s.date}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Research" className="cmd-group">
            {research.slice(0, 5).map((r) => (
              <Command.Item
                key={r.slug}
                value={`research-${r.slug}-${r.title.zh} ${r.title.en}`}
                onSelect={() => go(`/${locale}/research/${r.slug}`)}
                className="cmd-item"
              >
                <BookOpen className="h-4 w-4 text-fg-muted" />
                <span>{(r.title as any)[locale]}</span>
                <span className="ml-auto text-[10px] text-fg-subtle">{r.date}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading={t("themeHeading")} className="cmd-group">
            <Command.Item
              value="theme-toggle"
              onSelect={() => setTheme(isDark ? "light" : "dark")}
              className="cmd-item"
            >
              {isDark ? <Sun className="h-4 w-4 text-fg-muted" /> : <Moon className="h-4 w-4 text-fg-muted" />}
              <span>{isDark ? t("themeLight") : t("themeDark")}</span>
            </Command.Item>
          </Command.Group>

          <Command.Group heading={t("localeHeading")} className="cmd-group">
            <Command.Item
              value="locale-switch"
              onSelect={() => {
                const segs = (pathname || `/${locale}`).split("/");
                segs[1] = otherLocale;
                go(segs.join("/") || `/${otherLocale}`);
              }}
              className="cmd-item"
            >
              <Languages className="h-4 w-4 text-fg-muted" />
              <span>{otherLocale === "en" ? t("localeEn") : t("localeZh")}</span>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command.Dialog>

      <style jsx global>{`
        .cmd-group {
          padding: 4px 0;
        }
        .cmd-group [cmdk-group-heading] {
          padding: 8px 12px 4px;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgb(100, 116, 139);
        }
        .cmd-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border-radius: 10px;
          font-size: 13px;
          color: rgb(248, 250, 252);
          cursor: pointer;
        }
        .cmd-item[data-selected="true"] {
          background: linear-gradient(
            135deg,
            rgba(59, 130, 246, 0.12),
            rgba(139, 92, 246, 0.12)
          );
        }
      `}</style>
    </>
  );
}
