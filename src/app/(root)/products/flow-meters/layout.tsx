import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Flow Meters - A. H. Engineering Services",
  description: "Accurate and reliable flow meters for industrial automation. Get a quotation within 24 hours from A. H. Engineering Services.",
  openGraph: {
    title: "Flow Meters - A. H. Engineering Services",
    description: "Explore precision flow meters for your industrial applications. Request a quote within 24 hours.",
    url: "https://ahengineeringservices.com/products/flow-meters",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Flow Meters by A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flow Meters - A. H. Engineering Services",
    description: "Browse industrial flow meters designed for performance and reliability. Get your quote fast.",
    images: ["https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/flow-meters",
  },
};


// **Remove <html> and <body> here**
export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
