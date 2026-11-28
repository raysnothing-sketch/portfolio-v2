"use client";

import { useState } from "react";

import { ArrowIcon, GithubMark } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n";

export function ContactSection({ email, dict }: { email: string | null; dict: Dictionary }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/12 blur-[110px]" />
      </div>

      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line/90 bg-white/75 px-6 py-14 text-center shadow-[0_12px_40px_rgba(15,23,42,0.05)] backdrop-blur-sm sm:px-14">
            <p className="mb-4 font-mono text-[0.65rem] tracking-[0.28em] text-violet uppercase">
              {dict.contact.kicker}
            </p>
            <h2 className="mx-auto max-w-2xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.08] font-medium tracking-[-0.025em] text-balance">
              {dict.contact.title}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-mute sm:text-base">
              {dict.contact.body}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="group flex items-center gap-3 rounded-full bg-chalk px-7 py-3.5 font-mono text-[0.7rem] tracking-[0.14em] text-white uppercase transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {email}
                  <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <span className="rounded-full border border-line px-7 py-3.5 font-mono text-[0.7rem] tracking-[0.14em] text-mute uppercase">
                  {dict.contact.emailLabel}
                </span>
              )}

              <a
                href="https://github.com/raysnothing-sketch"
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-3.5 font-mono text-[0.7rem] tracking-[0.14em] text-chalk uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/40"
              >
                <GithubMark className="size-4" />
                {dict.contact.github}
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4 font-mono text-[0.62rem] tracking-[0.16em] text-mute uppercase">
              {email && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="transition-colors hover:text-chalk"
                >
                  {copied ? dict.contact.copied : dict.contact.copyHint}
                </button>
              )}
              <span aria-hidden="true" className="text-line">
                /
              </span>
              <span>{dict.contact.location}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}