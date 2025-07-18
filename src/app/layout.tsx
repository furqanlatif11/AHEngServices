import { Space_Grotesk } from "next/font/google";
import type { Metadata } from "next";
import "./globals.scss"; // Import global styles
import Navbar from "./(root)/_components/navbar";
import Footer from "./(root)/_components/footer";
import BackToTopButton from "./(root)/_components/top-button";
import WhatsappButton from "./(root)/_components/whatsapp-btn";
import { Toaster } from "react-hot-toast";
import { SpeedInsights } from "@vercel/speed-insights/next";
// Load Space Grotesk font from Google Fonts
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "AH Engineering Services | Industrial Solutions",
  description:
    "Providing top-notch industrial solutions with automation and expertise.",
  openGraph: {
    title: "AH Engineering Services | Industrial Solutions",
    description:
      "Providing top-notch industrial solutions with automation and expertise.",
    url: "https://ahengineeringserviecs.com",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.png",
        width: 1200,
        height: 630,
        alt: "AH Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AH Engineering Services | Industrial Solutions",
    description:
      "Providing top-notch industrial solutions with automation and expertise.",
    images: "/assets/images/ahEngineeringServicesOGImage.png",
  },
  icons: {
    icon: "/assets/images/Favicon_AHE.svg",
  },
};

// RootLayout component
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/images/Favicon_AHE.png" sizes="32x32" />
      </head>
      <body className={`${spaceGrotesk.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTopButton />
        <WhatsappButton />
        <Toaster position="top-center" />
        <SpeedInsights />
      </body>
    </html>
  );
}
