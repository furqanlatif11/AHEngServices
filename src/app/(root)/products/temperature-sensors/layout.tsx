import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Buy Gauges - A. H. Engineering Services",
  description: "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
  openGraph: {
    title: "Products - A. H. Engineering Services",
    description: "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
    url: "https://yourdomain.com/about",
    images: [
      {
        url: "/assets/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services - A. H. Engineering Services",
    description: "Discover A. H. Engineering Services - your trusted partner in industrial solutions.",
    images: ["/assets/images/twitter-image.jpg"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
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
