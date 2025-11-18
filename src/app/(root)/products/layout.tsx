import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Products - A. H. Engineering Services",
  description:
    "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
  keywords: ["Industrial Products", "Automation Components", "Transmitters", "Valves", "Engineering Solutions"],
  openGraph: {
    title: "Products - A. H. Engineering Services",
    description:
      "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
    url: "https://ahengineeringservices.com/products",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products - A. H. Engineering Services",
    description:
      "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products",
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
