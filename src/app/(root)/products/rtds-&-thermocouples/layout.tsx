import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "RTDs & Thermocouples - A. H. Engineering Services",
  description: "Explore high-accuracy RTDs and thermocouples for industrial temperature measurement. Get quotations within 24 hours.",
  openGraph: {
    title: "RTDs & Thermocouples - A. H. Engineering Services",
    description: "Reliable temperature sensors including RTDs and thermocouples for your industrial needs. Request a quote today.",
    url: "https://ahengineeringservices.com/products/rtds-&-thermocouples",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webpp", // Use .webp if possible for better performance
        width: 1200,
        height: 630,
        alt: "RTDs and Thermocouples - A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RTDs & Thermocouples - A. H. Engineering Services",
    description: "Browse industrial-grade RTDs and thermocouples. Trusted temperature sensing solutions. Get a quote now.",
    images: ["https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/rtds-&-thermocouples",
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
