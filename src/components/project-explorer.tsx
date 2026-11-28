"use client";

import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n";
import type { Project, ProjectGroup } from "@/lib/types";

const GROUP_ORDER: ProjectGroup[] = ["featured", "other", "exploration"];

export function ProjectExplorer({
  projects,
  labels,
  locale,
}: {
  projects: Project[];
  labels: Dictionary["projects"];
  locale: string;
}) {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="mb-3 font-mono text-[0.65rem] tracking-[0.28em] text-violet uppercase">
            {labels.kicker}
          </p>
          <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-balance">
            {labels.title}
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">
            {labels.intro}
          </p>
        </Reveal>

        <div className="mt-14 space-y-16">
          {GROUP_ORDER.map((group) => {
            const groupProjects = projects.filter((project) => project.group === group);
            if (groupProjects.length === 0) return null;
            return (
              <div key={group}>
                <Reveal>
                  <div className="mb-6 flex items-center gap-4">
                    <h3 className="font-mono text-[0.7rem] tracking-[0.22em] text-chalk uppercase">
                      {labels.groups[group]}
                    </h3>
                    <div className="h-px flex-1 bg-line/80" />
                    <span className="font-mono text-[0.65rem] text-mute">{groupProjects.length}</span>
                  </div>
                </Reveal>
                <div className="grid gap-4 md:grid-cols-2">
                  {groupProjects.map((project, index) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={index}
                      labels={labels}
                      locale={locale}
                    />
                  ))}
                </div>
              </div>
            );
          })}
          {projects.length === 0 && <p className="text-sm text-mute">{labels.empty}</p>}
        </div>
      </div>
    </section>
  );
}