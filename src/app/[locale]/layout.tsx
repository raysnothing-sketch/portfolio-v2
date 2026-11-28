import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";

import { isLocale, localeOg, localePath, locales } from "@/lib/i18n/config";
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
    locales.map((code) => [code, `${site}${localePath(code)}`]),
  );

  return {
    metadataBase: new URL(site),
    title: {
      default: dict.meta.title,
      template: `%s — ${dict.nav.brand}`,
    },
    description: dict.meta.description,
    alternates: {
      canonical: localePath(isLocale(locale) ? locale : "en"),
      languages: { ...languages, "x-default": `${site}${localePath("en")}` },
    },
    openGraph: {
      type: "website",
      siteName: dict.nav.brand,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: localeOg[isLocale(locale) ? locale : "en"],
      alternateLocale: locales.filter((code) => code !== locale).map((code) => localeOg[code]),
      url: `${site}${localePath(isLocale(locale) ? locale : "en")}`,
      images: [
        {
          url: `/${isLocale(locale) ? locale : "en"}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${dict.nav.brand} — ${dict.meta.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`/${isLocale(locale) ? locale : "en"}/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-ink font-sans text-chalk antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-violet focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          {dict.a11y.skip}
        </a>
        <div className="page-noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}