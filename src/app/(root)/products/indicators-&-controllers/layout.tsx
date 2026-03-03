import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Industrial Indicators & Controllers | A. H. Engineering Services",
  description: "High-precision industrial indicators and controllers for PLC, SCADA, and automation systems. Fast quotations for sugar, textile, and flour mills in Pakistan.",
  openGraph: {
    title: "Industrial Indicators & Controllers | A. H. Engineering Services",
    description: "Durable and accurate indicators and controllers for industrial automation. Request your quote today for PLC, SCADA, and factory systems.",
    url: "https://ahengineeringservices.com/products/indicators-controllers",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Industrial Indicators and Controllers by A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Indicators & Controllers | A. H. Engineering Services",
    description: "Reliable industrial indicators and controllers for PLC, SCADA, and factory automation. Get a fast quotation today.",
    images: ["https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/indicators-controllers",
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
