import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Industrial Valve Positioners Supplier in Pakistan | A.H. Engineering Services",
  description:
    "Supplier of industrial valve positioners in Pakistan for precise control valve automation. Reliable, high-performance solutions for sugar, textile, and process industries. Fast quotation within 24 hours.",
  openGraph: {
    title: "Industrial Valve Positioners Supplier in Pakistan | A.H. Engineering Services",
    description:
      "High-performance industrial valve positioners for accurate control valve operation. Request a fast quotation from A.H. Engineering Services.",
    url: "https://ahengineeringservices.com/products/positioners",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Industrial Valve Positioners Supplier in Pakistan",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valve Positioners Supplier in Pakistan | A.H. Engineering Services",
    description:
      "Precision industrial valve positioners for automation systems. Expert technical support and fast quotations available.",
    images: [
      "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
    ],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/positioners",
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
