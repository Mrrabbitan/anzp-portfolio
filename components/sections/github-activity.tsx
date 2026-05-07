"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Github, Star, GitFork, Lock } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/data/site";
import { useEffect, useMemo, useState } from "react";

// react-github-calendar is client-only and is heavy, lazy-load it.
const GitHubCalendar = dynamic(() => import("react-github-calendar"), { ssr: false });

type Repo = {
  name: string;
  description: string | null;
  stargazerCount: number;
  forkCount: number;
  url: string;
  isPrivate?: boolean;
  pushedAt?: string;
  primaryLanguage: { name: string; color: string } | null;
};

type Tab = "public" | "private";

function fmtDate(iso?: string) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toISOString().slice(0, 10);
  } catch {
    return iso;
  }
}

export function GitHubActivity() {
  const t = useTranslations("github");
  const [pinned, setPinned] = useState<Repo[] | null>(null);
  const [all, setAll] = useState<Repo[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("public");

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/github?user=${siteConfig.github}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setPinned(data.pinned ?? []);
        setAll(data.all ?? []);
        if (data.error) setError(data.error);
      })
      .catch((e) => !cancelled && setError(String(e)));
    return () => {
      cancelled = true;
    };
  }, []);

  const publics = useMemo(
    () => (all ?? []).filter((r) => !r.isPrivate),
    [all]
  );
  const privates = useMemo(
    () => (all ?? []).filter((r) => !!r.isPrivate),
    [all]
  );

  const currentList = tab === "public" ? publics : privates;

  return (
    <Section>
      <SectionHeader eyebrow="05 · Code" title={t("heading")} />

      <Card className="overflow-x-auto">
        <CardContent className="p-6">
          <div className="github-cal flex justify-center">
            <GitHubCalendar
              username={siteConfig.github}
              colorScheme="dark"
              theme={{
                light: ["#0a0a0f", "#1e293b", "#3b82f6", "#6366f1", "#8b5cf6"],
                dark: ["#0a0a0f", "#1e293b", "#3b82f6", "#6366f1", "#8b5cf6"]
              }}
              fontSize={11}
              blockMargin={3}
              blockSize={11}
            />
          </div>
        </CardContent>
      </Card>

      {pinned && pinned.length > 0 && (
        <>
          <h3 className="mt-8 mb-3 text-sm uppercase tracking-[0.18em] text-fg-subtle">
            Pinned
          </h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {pinned.slice(0, 6).map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="group block"
              >
                <Card className="h-full">
                  <CardContent className="space-y-2 p-4">
                    <div className="flex items-center gap-2">
                      <Github className="h-3.5 w-3.5 text-fg-muted" />
                      <span className="font-mono text-sm font-medium transition-colors group-hover:text-grad">
                        {r.name}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-xs text-fg-muted">
                      {r.description ?? "No description"}
                    </p>
                    <div className="flex items-center gap-3 text-[10px] text-fg-subtle">
                      {r.primaryLanguage && (
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ background: r.primaryLanguage.color }}
                          />
                          {r.primaryLanguage.name}
                        </span>
                      )}
                      <span className="num inline-flex items-center gap-1">
                        <Star className="h-3 w-3" /> {r.stargazerCount}
                      </span>
                      <span className="num inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" /> {r.forkCount}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </>
      )}

      {all && all.length > 0 && (
        <>
          <div className="mt-10 mb-4 flex items-center justify-between">
            <h3 className="text-sm uppercase tracking-[0.18em] text-fg-subtle">
              All Repositories
            </h3>
            <div
              role="tablist"
              aria-label="Repo visibility"
              className="inline-flex rounded-full border border-border bg-bg/40 p-1 text-xs"
            >
              <button
                role="tab"
                aria-selected={tab === "public"}
                onClick={() => setTab("public")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  tab === "public"
                    ? "bg-grad-brand text-white shadow-glow"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                Public ({publics.length})
              </button>
              <button
                role="tab"
                aria-selected={tab === "private"}
                onClick={() => setTab("private")}
                className={`ml-1 inline-flex items-center gap-1 rounded-full px-3 py-1 transition-colors ${
                  tab === "private"
                    ? "bg-amber-500/20 text-amber-200 ring-1 ring-amber-500/40"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <Lock className="h-3 w-3" /> Private · NDA ({privates.length})
              </button>
            </div>
          </div>

          {currentList.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-bg/30 p-6 text-center text-xs text-fg-subtle">
              {tab === "private"
                ? "No private repositories surfaced (token may not match this account)."
                : "No public repositories yet."}
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {currentList.map((r) =>
                tab === "public" ? (
                  <a
                    key={r.name}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block"
                  >
                    <Card className="h-full">
                      <CardContent className="space-y-2 p-4">
                        <div className="flex items-center gap-2">
                          <Github className="h-3.5 w-3.5 text-fg-muted" />
                          <span className="font-mono text-sm font-medium transition-colors group-hover:text-grad">
                            {r.name}
                          </span>
                        </div>
                        <p className="line-clamp-2 text-xs text-fg-muted">
                          {r.description ?? "No description"}
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-fg-subtle">
                          {r.primaryLanguage && (
                            <span className="inline-flex items-center gap-1">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ background: r.primaryLanguage.color }}
                              />
                              {r.primaryLanguage.name}
                            </span>
                          )}
                          <span className="num inline-flex items-center gap-1">
                            <Star className="h-3 w-3" /> {r.stargazerCount}
                          </span>
                          <span className="num inline-flex items-center gap-1">
                            <GitFork className="h-3 w-3" /> {r.forkCount}
                          </span>
                          {r.pushedAt && <span className="num">· {fmtDate(r.pushedAt)}</span>}
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                ) : (
                  <div key={r.name} className="group block cursor-not-allowed">
                    <Card className="h-full border-amber-500/20 bg-amber-500/[0.03]">
                      <CardContent className="space-y-2 p-4">
                        <div className="flex items-center gap-2">
                          <Lock className="h-3.5 w-3.5 text-amber-300" />
                          <span className="font-mono text-sm font-medium text-fg/90">
                            {r.name}
                          </span>
                          <span className="ml-auto inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-amber-300">
                            NDA
                          </span>
                        </div>
                        <p className="line-clamp-2 text-xs italic text-fg-muted">
                          🔒 NDA-protected (existence proof only)
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-fg-subtle">
                          {r.primaryLanguage && (
                            <span className="inline-flex items-center gap-1">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ background: r.primaryLanguage.color }}
                              />
                              {r.primaryLanguage.name}
                            </span>
                          )}
                          {r.pushedAt && <span className="num">{fmtDate(r.pushedAt)}</span>}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )
              )}
            </div>
          )}
        </>
      )}

      {error && (
        <p className="mt-4 text-xs text-fg-subtle">
          GitHub data unavailable. Set <code className="font-mono">GITHUB_TOKEN</code> env to enable Pinned + private repos.
        </p>
      )}

      <div className="mt-6 text-right">
        <a
          href={`https://github.com/${siteConfig.github}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"
        >
          {t("viewProfile")}
        </a>
      </div>

      <style jsx global>{`
        .github-cal .react-activity-calendar text {
          fill: rgba(248, 250, 252, 0.6) !important;
        }
      `}</style>
    </Section>
  );
}
