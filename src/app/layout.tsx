// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Dashboard - A.H. Engineering Services | Manage Customers, Projects, and Invoices",
  description:
    "Private dashboard for existing customers. Requires authentication.",
  keywords: [
    "Dashboard",
    "Admin",
    "Client Portal",
    "A.H. Engineering Services",
  ],
  openGraph: {
    title:
      "Dashboard - A.H. Engineering Services",
    description:
      "Private dashboard area for authenticated users.",
    url: "https://www.ahengineeringservices.com/dashboard",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.jpg",
        width: 1200,
        height: 630,
        alt: "Dashboard - A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Dashboard - A.H. Engineering Services",
    description:
      "Private dashboard area for authenticated users.",
    images: ["/assets/images/ahEngineeringServicesOGImage.jpg"],
  },
  icons: {
    icon: "/assets/images/Favicon_AHE.svg",
  },
  alternates: {
    canonical: "https://www.ahengineeringservices.com/dashboard",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
