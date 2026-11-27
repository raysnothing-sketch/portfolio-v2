"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { ArrowIcon, GithubMark } from "@/components/icons";
import { StatsRow } from "@/components/stats-row";
import type { Dictionary } from "@/lib/i18n";
import type { ProfileStats } from "@/lib/types";

const HeroScene = dynamic(() => import("@/components/hero-scene").then((mod) => mod.HeroScene), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute top-1/2 left-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[120px]" />
    </div>
  ),
});

export function Hero({ stats, dict }: { stats: ProfileStats; dict: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      ref={ref}
      id="accueil"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-10 sm:pt-28"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <div className="grid-floor mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet/12 blur-[110px] animate-aurora" />
        <div className="absolute right-[-8%] bottom-[-12%] h-[28rem] w-[28rem] rounded-full bg-cyan/10 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.55),transparent_55%)]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[-14%] -z-10 hidden w-[58%] opacity-90 md:block [mask-image:radial-gradient(circle_at_55%_50%,#000_38%,transparent_72%)]"
      >
        <HeroScene />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(100deg,rgba(247,248,252,0.96)_0%,rgba(247,248,252,0.92)_38%,rgba(247,248,252,0.55)_54%,transparent_72%)] md:block"
      />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="shell relative w-full">
        <div className="max-w-2xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.68rem] tracking-[0.26em] text-mute uppercase"
          >
            <span className="text-cyan">{dict.hero.eyebrowLeft}</span>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <span>{dict.hero.eyebrowRight}</span>
          </motion.p>

          <h1 className="text-[clamp(2.25rem,5.4vw,3.9rem)] leading-[1.03] font-medium tracking-[-0.03em]">
            {dict.hero.titleLines.map((line, lineIndex) => (
              <span key={line} className="block overflow-hidden py-0.5">
                <motion.span
                  className={lineIndex === 1 ? "text-gradient inline-block" : "inline-block"}
                  initial={reduce ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.08 * lineIndex,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-mute sm:text-base"
          >
            {dict.hero.description}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href="#projets"
              className="group inline-flex items-center gap-2 rounded-full bg-chalk px-5 py-3 text-sm font-medium text-ink shadow-[0_10px_30px_rgba(18,23,42,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(18,23,42,0.22)]"
            >
              {dict.hero.primaryCta}
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="https://github.com/raysnothing-sketch"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-5 py-3 text-sm text-chalk shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/40 hover:bg-white"
            >
              <GithubMark className="size-4 text-mute" />
              {dict.hero.secondaryCta}
            </a>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Highlights"
          >
            {dict.hero.proofStrip.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line/80 bg-ink-card/35 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.08em] text-mute/90"
              >
                {item}
              </li>
            ))}
          </motion.ul>

          <StatsRow stats={stats} labels={dict.hero.stats} />
        </div>
      </motion.div>
    </section>
  );
}
