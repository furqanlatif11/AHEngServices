import { Metadata } from "next";
import React from "react";
import HeroSection from './_components/herosection'; // Import HeroSection
import Mission from "./_components/mission";
import Services from "./_components/services";

// Metadata for SEO
export const metadata: Metadata = {
  title: "Home | My Next.js App",
  description: "Welcome to my Next.js app homepage.",
  keywords: ["Home", "Next.js", "SEO"],
  openGraph: {
    title: "Home | My Next.js App",
    description: "Discover the homepage of My Next.js App.",
    url: "https://yourdomain.com",
    images: [
      {
        url: "https://yourdomain.com/og-home.jpg",
        alt: "Home page image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home | My Next.js App",
    description: "Welcome to the homepage of My Next.js App.",
    images: ["https://yourdomain.com/twitter-home.jpg"],
  },
};

// Homepage Component
export default function Home() {
  return (
      <>
      <HeroSection />
      <Mission />
      <Services/>
      </>
  );
}
