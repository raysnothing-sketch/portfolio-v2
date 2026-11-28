"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { ArrowIcon } from "@/components/icons";
import type { Dictionary } from "@/lib/i18n";

const HeroScene = dynamic(() => import("@/components/hero-scene").then((mod) => mod.HeroScene), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute top-1/2 left-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[120px]" />
    </div>
  ),
});

export function Hero({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_0%,rgba(109,94,252,0.12),transparent_68%)]" />
        <div className="absolute top-[18%] -left-24 size-[24rem] rounded-full bg-violet/10 blur-[110px]" />
        <div className="absolute right-[-8rem] bottom-[12%] size-[22rem] rounded-full bg-gold/10 blur-[110px]" />
        <div className="grid-floor absolute inset-0 opacity-50" />
      </div>

      <HeroScene />

      <motion.div style={{ y: contentY, opacity }} className="shell relative">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[0.68rem] tracking-[0.28em] text-violet uppercase"
        >
          {dict.hero.eyebrow}
        </motion.p>

        <h1 className="mt-6 max-w-5xl text-[clamp(2.5rem,7vw,6.2rem)] leading-[0.95] font-medium tracking-[-0.045em] text-chalk text-balance">
          {dict.hero.titleLines.map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={i === 1 ? "block text-mute" : "block"}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-mute sm:text-lg"
        >
          {dict.hero.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-mute/90 sm:text-base"
        >
          {dict.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-2xl border border-line/80 bg-white/60 px-5 py-4 backdrop-blur-sm max-w-2xl"
        >
          <p className="font-mono text-[0.62rem] tracking-[0.22em] text-gold uppercase">
            {dict.hero.focusLabel}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-chalk/85">{dict.hero.focus}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-chalk px-6 py-3 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            {dict.hero.primaryCta}
            <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-3 text-sm font-medium text-chalk transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/40 hover:bg-white"
          >
            {dict.hero.secondaryCta}
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-14 font-mono text-[0.62rem] tracking-[0.22em] text-mute uppercase"
        >
          {dict.hero.scroll}
        </motion.p>
      </motion.div>
    </section>
  );
}