import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Industrial Control & Isolation Valves Supplier in Pakistan | A. H. Engineering Services",
  description:
    "Leading supplier of industrial control and isolation valves in Pakistan. High-performance valves for sugar, textile, and process industries. Fast quotation and expert technical support.",
  openGraph: {
    title: "Industrial Control & Isolation Valves Supplier in Pakistan | A. H. Engineering Services",
    description:
      "High-quality industrial control and isolation valves for process industries in Pakistan. Request a fast quotation from A.H. Engineering Services.",
    url: "https://ahengineeringservices.com/products/valves",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Industrial Control and Isolation Valves Supplier in Pakistan",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Valves Supplier in Pakistan | A. H. Engineering Services",
    description:
      "Premium control and isolation valves for industrial applications. Get expert consultation and fast quotation.",
    images: [
      "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
    ],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/valves",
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
