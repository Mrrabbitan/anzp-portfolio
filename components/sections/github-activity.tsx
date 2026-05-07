"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Github, Star, GitFork } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/data/site";
import { useEffect, useState } from "react";

// react-github-calendar is client-only and is heavy, lazy-load it.
const GitHubCalendar = dynamic(() => import("react-github-calendar"), { ssr: false });

type Repo = {
  name: string;
  description: string | null;
  stargazerCount: number;
  forkCount: number;
  url: string;
  primaryLanguage: { name: string; color: string } | null;
};

export function GitHubActivity() {
  const t = useTranslations("github");
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/github?user=${siteConfig.github}`)
      .then((r) => r.json())
      .then((data) => !cancelled && setRepos(data.pinned ?? []))
      .catch((e) => !cancelled && setError(String(e)));
    return () => {
      cancelled = true;
    };
  }, []);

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

      {repos && repos.length > 0 && (
        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {repos.slice(0, 6).map((r) => (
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
      )}

      {error && (
        <p className="mt-4 text-xs text-fg-subtle">
          GitHub data unavailable. Set <code className="font-mono">GITHUB_TOKEN</code> env to enable Pinned repos.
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
