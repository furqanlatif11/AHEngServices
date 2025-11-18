import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Buy Industrial Valves - A. H. Engineering Services",
  description: "Request a quotation for high-quality control and isolation valves. Fast delivery and expert support within 24 hours.",
  openGraph: {
    title: "Industrial Valves - A. H. Engineering Services",
    description: "Explore durable and precision-engineered valves for industrial applications. Get a fast quotation from A. H. Engineering Services.",
    url: "https://ahengineeringservices.com/products/valves",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Industrial Valves by A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buy Industrial Valves - A. H. Engineering Services",
    description: "Precision control and isolation valves for your industry. Get a quote within 24 hours.",
    images: ["https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp"],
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
