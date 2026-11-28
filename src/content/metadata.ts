import type { Metadata } from "next";
import { localePaths, type Locale } from "./locales";
import { translations } from "./translations";

const siteUrl = new URL("https://www.bvitriak.site");

export function portfolioMetadata(locale: Locale): Metadata {
  const { title, description, openGraphLocale } = translations[locale].metadata;

  return {
    metadataBase: siteUrl,
    title,
    description,
    alternates: {
      canonical: localePaths[locale],
      languages: { ...localePaths, "x-default": localePaths.en },
    },
    openGraph: {
      type: "website",
      locale: openGraphLocale,
      url: localePaths[locale],
      title,
      description,
    },
  };
}
