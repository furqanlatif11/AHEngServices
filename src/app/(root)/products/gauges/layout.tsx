import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title:
    "Industrial Gauges Supplier in Pakistan | Pressure, Temperature & Vacuum",
  description:
    "Buy industrial gauges in Pakistan including pressure, temperature, vacuum & compound gauges. Trusted supplier for oil, gas, textile & sugar industries.",

  openGraph: {
    title:
      "Industrial Gauges Supplier in Pakistan | Pressure, Temperature & Vacuum",
    description:
      "Buy industrial gauges in Pakistan including pressure, temperature, vacuum & compound gauges. Trusted supplier for oil, gas, textile & sugar industries.",
    url: "https://ahengineeringservices.com/products/gauges",
    images: [
      {
        url: "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Industrial Gauges Supplier in Pakistan – A. H. Engineering Services",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Industrial Gauges Supplier in Pakistan | Pressure, Temperature & Vacuum",
    description:
      "Buy industrial gauges in Pakistan including pressure, temperature, vacuum & compound gauges. Trusted supplier for oil, gas, textile & sugar industries.",
    images: [
      "https://ahengineeringservices.com/assets/images/ahEngineeringServicesOGImage.webp",
    ],
  },

  alternates: {
    canonical: "https://ahengineeringservices.com/products/gauges",
  },

  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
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
