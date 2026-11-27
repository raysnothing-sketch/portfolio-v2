"use client";

import { useMemo, useState } from "react";

import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ProofSection({ dict }: { dict: Dictionary }) {
  const [ran, setRan] = useState(false);
  const [running, setRunning] = useState(false);

  const checks = useMemo(() => {
    const https = typeof window !== "undefined" ? window.location.protocol === "https:" : true;
    return dict.proof.demoChecks.map((check) => ({
      ...check,
      ok:
        check.id === "https"
          ? https
          : check.id === "headers" || check.id === "validation" || check.id === "secrets",
    }));
  }, [dict.proof.demoChecks]);

  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);

  async function runAudit() {
    setRunning(true);
    await new Promise((r) => setTimeout(r, 550));
    setRan(true);
    setRunning(false);
  }

  return (
    <section id="preuves" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="mb-3 font-mono text-[0.65rem] tracking-[0.28em] text-lime uppercase">
            {dict.proof.kicker}
          </p>
          <h2 className="text-[clamp(1.9rem,3.6vw,2.7rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance">
            {dict.proof.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">
            {dict.proof.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {dict.proof.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.06}>
              <article className="flex h-full flex-col rounded-2xl border border-line/90 bg-white/70 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.07)]">
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-mute/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-medium tracking-tight text-chalk">{pillar.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{pillar.body}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Evidence">
                  {pillar.evidence.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line/70 bg-ink-soft/70 px-2 py-1 font-mono text-[0.6rem] text-mute/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <article className="h-full rounded-2xl border border-line/90 bg-white/70 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-sm sm:p-7">
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-cyan uppercase">
                GitHub
              </p>
              <h3 className="mt-3 text-xl font-medium tracking-tight text-chalk">
                {dict.proof.githubTitle}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">
                {dict.proof.githubBody}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { k: "Repos", v: "Live sync" },
                  { k: "Cache", v: "1h revalidate" },
                  { k: "Source", v: "GitHub API" },
                ].map((item) => (
                  <div key={item.k} className="rounded-xl border border-line/70 bg-ink-soft/60 p-4">
                    <div className="font-mono text-[0.6rem] tracking-[0.14em] text-mute/70 uppercase">
                      {item.k}
                    </div>
                    <div className="mt-2 text-sm text-chalk">{item.v}</div>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <article className="h-full rounded-2xl border border-violet/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(244,247,255,0.95))] p-6 shadow-[0_10px_35px_rgba(109,94,252,0.08)] sm:p-7">
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-violet uppercase">
                Security demo
              </p>
              <h3 className="mt-3 text-xl font-medium tracking-tight text-chalk">
                {dict.proof.demoTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{dict.proof.demoBody}</p>

              <button
                type="button"
                onClick={runAudit}
                disabled={running}
                className="mt-5 inline-flex items-center rounded-full border border-violet/30 bg-violet/10 px-4 py-2 text-sm text-chalk transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet/15 disabled:opacity-60"
              >
                {running ? dict.proof.demoRunning : dict.proof.demoButton}
              </button>

              <div className="mt-5 space-y-2" aria-live="polite">
                {(ran ? checks : checks.map((c) => ({ ...c, ok: false }))).map((check) => (
                  <div
                    key={check.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-line/70 bg-white/70 px-3 py-2"
                  >
                    <div>
                      <div className="text-sm text-chalk">{check.label}</div>
                      <div className="text-xs text-mute/80">{check.detail}</div>
                    </div>
                    <span
                      className={cn(
                        "mt-0.5 font-mono text-[0.62rem]",
                        ran && check.ok ? "text-lime" : "text-mute/60",
                      )}
                    >
                      {ran ? (check.ok ? "PASS" : "CHECK") : "—"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-line/60 pt-4 font-mono text-[0.68rem] text-mute">
                {dict.proof.demoResult}:{" "}
                <span className="text-chalk">{ran ? `${score}%` : "—"}</span>{" "}
                <span className="text-mute/60">· {dict.proof.demoScore}</span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}