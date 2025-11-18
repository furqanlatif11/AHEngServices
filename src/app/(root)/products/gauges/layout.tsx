import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Industrial Gauges for Precision Monitoring – A. H. Engineering Services",
  description: "Request a quote for high-quality pressure and temperature gauges. Delivered across industries with precision and reliability.",
  openGraph: {
    title: "Industrial Gauges for Precision Monitoring – A. H. Engineering Services",
    description: "Request a quote for high-quality pressure and temperature gauges. Delivered across industries with precision and reliability.",
    url: "https://ahengineeringservices.com/products/gauges",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Industrial Gauges by A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Gauges for Precision Monitoring – A. H. Engineering Services",
    description: "Precision-engineered pressure and temperature gauges for your industrial needs.",
    images: ["https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/gauges",
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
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
