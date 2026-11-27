"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState, type PointerEvent } from "react";

import { ArrowIcon } from "@/components/icons";
import type { Dictionary } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const ACCENT_DOT: Record<Project["accent"], string> = {
  violet: "bg-violet",
  cyan: "bg-cyan",
  lime: "bg-lime",
};

const ACCENT_GLOW: Record<Project["accent"], string> = {
  violet: "rgba(124, 92, 255, 0.22)",
  cyan: "rgba(34, 211, 238, 0.18)",
  lime: "rgba(182, 243, 107, 0.16)",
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
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  const rotateX = useSpring(0, { stiffness: 180, damping: 20, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 20, mass: 0.4 });
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(340px circle at ${pointerX}% ${pointerY}%, ${ACCENT_GLOW[project.accent]}, transparent 68%)`;

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerX.set(x * 100);
    pointerY.set(y * 100);
    rotateY.set((x - 0.5) * 9);
    rotateX.set(-(y - 0.5) * 7);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
    pointerX.set(50);
    pointerY.set(50);
  }

  const updated = new Date(project.updatedAt).toLocaleDateString(
    locale === "de" ? "de-DE" : locale === "en" ? "en-US" : "fr-FR",
    { month: "short", year: "numeric" },
  );

  return (
    <motion.article
      layout
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/90 bg-white/70 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet/30 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)] sm:p-7"
    >
      <motion.span
        aria-hidden="true"
        style={{ backgroundImage: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] text-mute uppercase">
          <span className={cn("size-1.5 rounded-full", ACCENT_DOT[project.accent])} />
          {labels.categories[project.category]}
        </div>
        <span className="font-mono text-[0.62rem] text-mute/60 tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative mt-5 text-xl font-medium tracking-tight text-chalk sm:text-[1.35rem]">
        {project.title}
      </h3>

      <p className="relative mt-2.5 line-clamp-3 text-sm leading-relaxed text-mute">
        {project.tagline}
      </p>

      {project.stack.length > 0 && (
        <ul className="relative mt-5 flex flex-wrap gap-1.5" aria-label={labels.stack}>
          {project.stack.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line/80 bg-ink-soft/70 px-2 py-1 font-mono text-[0.62rem] text-mute/90"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}

      <div className="relative mt-auto flex items-end justify-between gap-4 pt-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.62rem] text-mute/70">
          {project.year && <span>{project.year}</span>}
          {project.stars > 0 && (
            <span aria-label={`${project.stars} ${labels.starsUnit}`}>★ {project.stars}</span>
          )}
          {project.featured && <span className="text-lime">{labels.featured}</span>}
          <span title={labels.updated}>{updated}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="rounded-full border border-line px-3 py-1.5 text-[0.7rem] text-mute transition-colors hover:border-cyan/40 hover:text-chalk"
          >
            {open ? labels.close : labels.caseStudy}
          </button>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-line px-3 py-1.5 text-[0.7rem] text-mute transition-colors hover:border-chalk/40 hover:text-chalk"
            >
              {labels.code}
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group/link inline-flex items-center gap-1.5 rounded-full bg-chalk px-3 py-1.5 text-[0.7rem] font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              {labels.view}
              <ArrowIcon className="size-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>

      {open && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mt-5 space-y-4 border-t border-line/70 pt-5 text-sm"
        >
          <p className="leading-relaxed text-mute">{project.summary}</p>
          {project.problem && (
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.14em] text-cyan uppercase">{labels.problem}</p>
              <p className="mt-1 leading-relaxed text-mute/95">{project.problem}</p>
            </div>
          )}
          {project.approach && (
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.14em] text-violet uppercase">{labels.approach}</p>
              <p className="mt-1 leading-relaxed text-mute/95">{project.approach}</p>
            </div>
          )}
          {project.impact && (
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.14em] text-lime uppercase">{labels.impact}</p>
              <p className="mt-1 leading-relaxed text-mute/95">{project.impact}</p>
            </div>
          )}
          {project.proofs.length > 0 && (
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.14em] text-mute/80 uppercase">{labels.proofs}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.proofs.map((proof) => (
                  <li key={`${project.slug}-${proof.url}`}>
                    <a
                      href={proof.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line/80 px-2.5 py-1 text-[0.68rem] text-mute transition-colors hover:border-chalk/30 hover:text-chalk"
                    >
                      {proof.label}
                      <ArrowIcon className="size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </motion.article>
  );
}