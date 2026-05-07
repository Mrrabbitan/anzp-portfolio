import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
  tone = "muted"
}: {
  className?: string;
  children: React.ReactNode;
  tone?: "muted" | "blue" | "violet" | "success";
}) {
  const tones: Record<string, string> = {
    muted: "border-border bg-bg-subtle/60 text-fg-muted",
    blue: "border-brand-blue/40 bg-brand-blue/10 text-brand-blue",
    violet: "border-brand-violet/40 bg-brand-violet/10 text-brand-violet",
    success: "border-success/40 bg-success/10 text-success"
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider num",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
