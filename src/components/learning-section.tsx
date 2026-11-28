import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n";

export function LearningSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="learning" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="mb-3 font-mono text-[0.65rem] tracking-[0.28em] text-gold uppercase">
            {dict.learning.eyebrow}
          </p>
          <p className="mb-3 font-mono text-[0.65rem] tracking-[0.28em] text-violet uppercase">
            {dict.learning.kicker}
          </p>
          <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-balance">
            {dict.learning.title}
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">
            {dict.learning.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {dict.learning.phases.map((phase, index) => (
            <Reveal key={phase.title} delay={index * 0.05}>
              <article className="h-full rounded-2xl border border-line/80 bg-white/70 p-6 backdrop-blur-sm">
                <p className="font-mono text-[0.62rem] tracking-[0.22em] text-gold uppercase">
                  {phase.label}
                </p>
                <h3 className="mt-4 text-lg font-medium tracking-tight text-chalk">{phase.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{phase.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14" delay={0.05}>
          <div className="mb-6 flex items-center gap-4">
            <h3 className="font-mono text-[0.7rem] tracking-[0.22em] text-chalk uppercase">
              {dict.learning.stagesTitle}
            </h3>
            <div className="h-px flex-1 bg-line/80" />
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {dict.learning.stages.map((stage, index) => (
            <Reveal key={stage.title} delay={index * 0.05}>
              <article className="relative h-full rounded-2xl border border-line/80 bg-white/70 p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full border border-gold/30 bg-gold/10 font-mono text-[0.65rem] text-gold">
                    {index + 1}
                  </span>
                  <h3 className="text-base font-medium tracking-tight text-chalk">{stage.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mute">{stage.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 rounded-xl border border-gold/20 bg-gold/[0.06] px-4 py-3 text-sm text-chalk/85">
            {dict.learning.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}