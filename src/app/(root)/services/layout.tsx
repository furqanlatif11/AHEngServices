import { Space_Grotesk } from "next/font/google";
import type { Metadata } from "next";
import Navbar from "../_components/navbar";
import Footer from "../_components/footer";

// // Load Space Grotesk font
// const spaceGrotesk = Space_Grotesk({
//   subsets: ["latin"],
//   display: "swap",
//   variable: "--font-space-grotesk",
// });

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Services - AH Engineering Services",
  description: "Discover AH Engineering Services - your trusted partner in industrial solutions.",
  openGraph: {
    title: "Services - AH Engineering Services",
    description: "Discover AH Engineering Services - your trusted partner in industrial solutions.",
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
    description: "Discover AH Engineering Services - your trusted partner in industrial solutions.",
    images: ["/assets/images/twitter-image.jpg"],
  },
  icons: {
    icon: "/assets/images/Favicon_AHE.png",
  },
};

// **Remove <html> and <body> here**
export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
