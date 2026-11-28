import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n";

export function StackSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="stack" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="mb-3 font-mono text-[0.65rem] tracking-[0.28em] text-violet uppercase">
            {dict.stack.kicker}
          </p>
          <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-balance">
            {dict.stack.title}
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">
            {dict.stack.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {dict.stack.categories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.05}>
              <article className="h-full rounded-2xl border border-line/80 bg-white/70 p-6 backdrop-blur-sm">
                <h3 className="font-mono text-[0.7rem] tracking-[0.22em] text-chalk uppercase">
                  {category.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {category.items.map((item) => (
                    <li key={item.name} className="flex items-center justify-between gap-3 border-b border-line/60 pb-3 last:border-0 last:pb-0">
                      <span className="text-sm text-chalk">{item.name}</span>
                      <span className="rounded-full border border-line bg-ink px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.12em] text-mute uppercase">
                        {dict.stack.levels[item.level as keyof typeof dict.stack.levels]}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}