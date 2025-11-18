import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Indicators & Controllers - A. H. Engineering Services",
  description: "High-performance industrial indicators and controllers for precise monitoring and control. Get a quotation within 24 hours.",
  openGraph: {
    title: "Indicators & Controllers - A. H. Engineering Services",
    description: "Explore durable and accurate indicators and controllers for industrial use. Request your quote today.",
    url: "https://ahengineeringservices.com/products/indicators-&-controllers",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Indicators and Controllers by A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indicators & Controllers - A. H. Engineering Services",
    description: "Reliable indicators and controllers tailored for industrial automation. Get a quick quotation now.",
    images: ["https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/indicators-&-controllers",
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
