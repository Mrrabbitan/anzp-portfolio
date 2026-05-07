import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28", className)}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-10 flex flex-col gap-3", align === "center" && "items-center text-center")}>
      {eyebrow && (
        <span className="num text-[10px] font-medium uppercase tracking-[0.18em] text-fg-muted">
          <span className="mr-2 inline-block h-px w-6 align-middle bg-grad-brand" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-title sm:text-display text-fg">
        <span className="text-grad">{title}</span>
      </h2>
      {description && <p className="max-w-2xl text-fg-muted">{description}</p>}
    </div>
  );
}
