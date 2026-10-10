import type { Metadata } from "next";

export const BASE_URL = "https://www.ahengineeringservices.com";

export interface SeoOptions {
  title: string;
  description: string;
  path?: string; // should start with a leading slash
  keywords?: string[];
  noindex?: boolean;
  nofollow?: boolean;
  ogImage?: string;
  ogType?: "website" | "article";
  twitterHandle?: string;
}

export function buildSeoMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noindex = false,
  nofollow = false,
  ogImage = "/assets/images/ahEngineeringServicesOGImage.jpg",
  ogType = "website",
  twitterHandle,
}: SeoOptions): Metadata {
  const canonicalUrl = new URL(path, BASE_URL).toString();
  const imageUrl = new URL(ogImage, BASE_URL).toString();

  const metadata: Metadata = {
    title,
    description,
    keywords,
    authors: [{ name: "A.H. Engineering Services" }],
    creator: "A.H. Engineering Services",
    formatDetection: {
      telephone: true,
      date: true,
      address: true,
      email: true,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: ogType,
      siteName: "A.H. Engineering Services",
      locale: "en_PK",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
          type: imageUrl.endsWith(".png") ? "image/png" : "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      ...(twitterHandle && { creator: twitterHandle }),
    },
    icons: {
      icon: "/assets/images/faviocn_Ahe_svg.svg",
      apple: "/assets/images/faviocn_Ahe_svg.svg",
    },
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !noindex,
      follow: !nofollow,
      nocache: false,
      googleBot: {
        index: !noindex,
        follow: !nofollow,
      },
    },
  };

  return metadata;
}

/**
 * Generate structured data for a breadcrumb list
 * Useful for SEO and search engine visibility
 */
export function generateBreadcrumbSchema(
  breadcrumbs: Array<{ label: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      ...breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.label,
        item: `${BASE_URL}${crumb.path}`,
      })),
    ],
  };
}

/**
 * Generate FAQPage structured data
 */
export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate LocalBusiness structured data
 */
export function generateLocalBusinessSchema(options?: {
  name?: string;
  description?: string;
  address?: string;
  phone?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: options?.name || "A.H. Engineering Services",
    image: `${BASE_URL}/assets/images/logo.svg`,
    description: options?.description || "Industrial automation and engineering services provider",
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
      addressLocality: options?.address || "Lahore",
    },
    telephone: options?.phone || "+92-21-111-244-244",
    url: BASE_URL,
  };
}
