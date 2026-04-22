import { Metadata } from "next";
import { SITE_URL, LAWYER } from "./constants";

export interface PageSEO {
  title: string;
  description: string;
  slug: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function buildMetadata(page: PageSEO): Metadata {
  const url = `${SITE_URL}${page.slug}`;
  const ogImage = page.ogImage ?? `${SITE_URL}/og-default.png`;

  return {
    title: page.title,
    description: page.description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    robots: page.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: `${LAWYER.name} — Abogado`,
      locale: "es_AR",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [ogImage],
    },
  };
}
