// import { Space_Grotesk } from "next/font/google";
import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Contact Us | A. H. Engineering Services",
  description:
    "Get in touch with A. H. Engineering Services for expert industrial automation solutions, product inquiries, and service consultations.",
  openGraph: {
    title: "Contact Us | A. H. Engineering Services",
    description:
      "Reach out to A. H. Engineering Services for trusted expertise in industrial automation, instrumentation, and engineering support.",
    url: "https://ahengineeringservices.com/contact",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "A. H. Engineering Services Contact",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | A. H. Engineering Services",
    description:
      "Connect with A. H. Engineering Services for expert industrial solutions and professional support.",
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/contact",
  },
};


// **Remove <html> and <body> here**
export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
