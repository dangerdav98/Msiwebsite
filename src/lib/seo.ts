import type { Metadata } from "next";

export const SITE_URL = "https://www.surfacegrowthco.com";
export const SITE_NAME = "Surface Growth Advisor";

/** Search title, description, canonical URL and share preview for one page. */
export function pageMeta(
  path: string,
  title: string,
  description: string,
  opts: { locale?: "en_US" | "es_US"; languages?: Record<string, string> } = {}
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, languages: opts.languages },
    openGraph: { type: "website", siteName: SITE_NAME, url: path, title, description, locale: opts.locale || "en_US" },
  };
}

/** The homepage exists in English at / and in Spanish at /es. */
export const HOME_LANGUAGES = { en: "/", es: "/es", "x-default": "/" };
