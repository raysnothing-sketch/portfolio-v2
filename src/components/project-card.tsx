"use client";

import { useState } from "react";

import { ArrowIcon, GithubMark } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const ACCENT: Record<Project["accent"], string> = {
  violet: "bg-violet",
  cyan: "bg-cyan",
  lime: "bg-lime",
  gold: "bg-gold",
};

const STATUS_STYLE: Record<Project["status"], string> = {
  live: "border-lime/30 bg-lime/10 text-lime",
  "in-progress": "border-gold/30 bg-gold/10 text-gold",
  exploration: "border-violet/30 bg-violet/10 text-violet",
  archived: "border-line bg-ink text-mute",
};

export function ProjectCard({
  project,
  index,
  labels,
  locale,
}: {
  project: Project;
  index: number;
  labels: Dictionary["projects"];
  locale: string;
}) {
  const [open, setOpen] = useState(false);
  const updated = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(
    new Date(project.updatedAt),
  );

  return (
    <Reveal delay={index * 0.05}>
      <article className="group flex h-full flex-col rounded-2xl border border-line/80 bg-white/72 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.03)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/25 hover:shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className={cn("size-2 rounded-full", ACCENT[project.accent])} />
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-mute uppercase">
                {labels.categories[project.category]}
              </p>
            </div>
            <h3 className="mt-3 text-xl font-medium tracking-tight text-chalk">{project.title}</h3>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.12em] uppercase",
              STATUS_STYLE[project.status],
            )}
          >
            {labels.statuses[project.status]}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-mute">{project.tagline}</p>
        {project.summary && (
          <p className="mt-3 text-sm leading-relaxed text-chalk/80">{project.summary}</p>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 6).map((item) => (
            <span
              key={item}
              className="rounded-full border border-line bg-ink px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.08em] text-mute uppercase"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-mute transition-colors hover:text-chalk"
            >
              <GithubMark className="size-4" />
              {labels.code}
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-mute transition-colors hover:text-chalk"
            >
              <ArrowIcon className="size-4" />
              {labels.live}
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="ml-auto inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.12em] text-chalk uppercase transition-colors hover:border-violet/35 hover:bg-violet/[0.04]"
            aria-expanded={open}
          >
            {open ? labels.close : labels.details}
          </button>
        </div>

        {open && (
          <div className="mt-5 space-y-4 border-t border-line/70 pt-5 text-sm">
            {project.problem && (
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.18em] text-violet uppercase">
                  {labels.problem}
                </p>
                <p className="mt-1.5 leading-relaxed text-mute">{project.problem}</p>
              </div>
            )}
            {project.features.length > 0 && (
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.18em] text-violet uppercase">
                  {labels.features}
                </p>
                <ul className="mt-2 space-y-1.5 text-mute">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.contribution && (
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.18em] text-violet uppercase">
                  {labels.contribution}
                </p>
                <p className="mt-1.5 leading-relaxed text-mute">{project.contribution}</p>
              </div>
            )}
            <p className="font-mono text-[0.62rem] tracking-[0.14em] text-mute uppercase">
              {labels.updated}: {updated}
            </p>
          </div>
        )}
      </article>
    </Reveal>
  );
}