// import { Space_Grotesk } from "next/font/google";
import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "About Us | A. H. Engineering Services",
  description:
    "Learn more about A. H. Engineering Services – our mission, vision, and commitment to delivering excellence in industrial automation and engineering solutions.",
  openGraph: {
    title: "About Us | A. H. Engineering Services",
    description:
      "Get to know A. H. Engineering Services – your reliable partner in industrial innovation, automation, and engineering expertise.",
    url: "https://ahengineeringservices.com/about",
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
    title: "About Us | A. H. Engineering Services",
    description:
      "Explore the story and strengths of A. H. Engineering Services – experts in industrial automation and control solutions.",
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/about",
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
