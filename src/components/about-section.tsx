import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n";

export function AboutSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="mb-3 font-mono text-[0.65rem] tracking-[0.28em] text-violet uppercase">
            {dict.about.kicker}
          </p>
          <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-balance">
            {dict.about.title}
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">
            {dict.about.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {dict.about.blocks.map((block, index) => (
            <Reveal key={block.title} delay={index * 0.06}>
              <article className="h-full rounded-2xl border border-line/80 bg-white/70 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.03)] backdrop-blur-sm">
                <p className="font-mono text-[0.62rem] tracking-[0.22em] text-gold uppercase">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-lg font-medium tracking-tight text-chalk">{block.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{block.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}