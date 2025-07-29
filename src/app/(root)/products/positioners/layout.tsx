import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Buy Valve Positioners - AH Engineering Services",
  description: "Get a quotation for reliable valve positioners within 24 hours. AH Engineering Services - your trusted industrial automation partner.",
  openGraph: {
    title: "Valve Positioners - AH Engineering Services",
    description: "Explore our range of high-performance valve positioners. Quick quotation and expert guidance from AH Engineering Services.",
    url: "https://ahengineeringservices.com/products/positioners",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webpp",
        width: 1200,
        height: 630,
        alt: "Valve Positioners by AH Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valve Positioners - AH Engineering Services",
    description: "Request a quote for industrial valve positioners. Trusted solutions for control and automation.",
    images: ["https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/Favicon_AHE.svg",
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
