import type { Metadata } from "next";

export const BASE_URL = "https://www.ahengineeringservices.com";

export interface SeoOptions {
  title: string;
  description: string;
  path?: string; // should start with a leading slash
  keywords?: string[];
  noindex?: boolean;
  nofollow?: boolean;
}

export function buildSeoMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noindex = false,
  nofollow = false,
}: SeoOptions): Metadata {
  const canonicalUrl = `${BASE_URL}${path}`;

  const metadata: Metadata = {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: `${BASE_URL}/assets/images/ahEngineeringServicesOGImage.webp`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BASE_URL}/assets/images/ahEngineeringServicesOGImage.webp`],
    },
    icons: {
      icon: "/assets/images/faviocn_Ahe_svg.svg",
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };

  if (noindex || nofollow) {
    metadata.robots = {
      index: !noindex,
      follow: !nofollow,
    };
  }

  return metadata;
}
