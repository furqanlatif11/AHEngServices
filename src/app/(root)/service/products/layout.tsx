import type { Metadata } from "next";
import Footer from "../../_components/footer";
import Navbar from "../../_components/navbar";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Products - AH Engineering Services",
  description:
    "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
  openGraph: {
    title: "Products - AH Engineering Services",
    description:
      "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
    url: "https://yourdomain.com/about",
    images: [
      {
        url: "/assets/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AH Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services - AH Engineering Services",
    description:
      "Discover AH Engineering Services - your trusted partner in industrial solutions.",
    images: ["/assets/images/twitter-image.jpg"],
  },
  icons: {
    icon: "/assets/images/Favicon_AHE.png",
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
