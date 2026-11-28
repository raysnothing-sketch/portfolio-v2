import { notFound } from "next/navigation";

import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { LearningSection } from "@/components/learning-section";
import { ProjectExplorer } from "@/components/project-explorer";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { StackSection } from "@/components/stack-section";
import { SystemSection } from "@/components/system-section";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const projects = await getProjects(locale);
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null;

  return (
    <>
      <SiteNav dict={dict} locale={locale} />

      <main id="content" className="relative overflow-x-clip">
        <Hero dict={dict} />

        <Reveal amount={0.08}>
          <AboutSection dict={dict} />
        </Reveal>

        <Reveal amount={0.06}>
          <ProjectExplorer projects={projects} labels={dict.projects} locale={locale} />
        </Reveal>

        <Reveal amount={0.08}>
          <StackSection dict={dict} />
        </Reveal>

        <Reveal amount={0.08}>
          <SystemSection dict={dict} />
        </Reveal>

        <Reveal amount={0.08}>
          <LearningSection dict={dict} />
        </Reveal>

        <ContactSection email={email} dict={dict} />
      </main>

      <SiteFooter dict={dict} />
    </>
  );
}