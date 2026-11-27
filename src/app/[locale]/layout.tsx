import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";

import { defaultLocale, isLocale, localeOg, localePath, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { env } from "@/lib/env";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const site = env.siteUrl().replace(/\/$/, "");

  const languages: Record<string, string> = Object.fromEntries(
    locales.map((code) => [code, localePath(code)]),
  );
  languages["x-default"] = localePath(defaultLocale);

  return {
    metadataBase: new URL(site),
    title: {
      default: dict.meta.title,
      template: `%s · GaZaRa`,
    },
    description: dict.meta.description,
    applicationName: "GaZaRa — Portfolio",
    authors: [{ name: "GaZaRa", url: "https://github.com/raysnothing-sketch" }],
    creator: "GaZaRa",
    keywords: [
      "Next.js",
      "TypeScript",
      "React",
      "Software Engineering",
      "Cybersecurity",
      "Cybersécurité",
      "Cybersicherheit",
      "portfolio",
      "security by design",
      "Three.js",
    ],
    alternates: {
      canonical: localePath(isLocale(locale) ? locale : defaultLocale),
      languages,
    },
    openGraph: {
      type: "website",
      locale: localeOg[isLocale(locale) ? locale : defaultLocale],
      alternateLocale: locales
        .filter((code) => code !== locale)
        .map((code) => localeOg[code]),
      url: localePath(isLocale(locale) ? locale : defaultLocale),
      siteName: "GaZaRa — Portfolio",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-svh bg-ink text-chalk antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-chalk focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          {dict.a11y.skip}
        </a>

        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_-10%,rgba(109,94,252,0.16),transparent_42%),radial-gradient(circle_at_85%_0%,rgba(8,145,178,0.12),transparent_38%),linear-gradient(180deg,#fbfcff_0%,#f4f7fc_100%)]" />
          <div className="absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet/10 blur-3xl animate-aurora" />
          <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(18,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(18,23,42,0.03)_1px,transparent_1px)] [background-size:56px_56px]" />
        </div>

        {children}
      </body>
    </html>
  );
}
