import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Industrial Transmitters for Automation – A. H. Engineering Services",
  description:
    "Request a quote for high-quality industrial transmitters. Trusted by leading industries for automation, process control, and reliability.",
  openGraph: {
    title: "Industrial Transmitters for Automation – A. H. Engineering Services",
    description:
      "Request a quote for high-quality industrial transmitters. Trusted by leading industries for automation, process control, and reliability.",
    url: "https://ahengineeringservices.com/products/transmitters", // adjust to real product URL
    type: "website",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "Industrial Transmitters by A. H. Engineering Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Transmitters for Automation – A. H. Engineering Services",
    description:
      "Explore reliable industrial transmitters for your process automation needs. Quick quotations & expert support available.",
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/products/transmitters", // adjust if needed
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
