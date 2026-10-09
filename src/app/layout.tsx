// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist_Mono, Urbanist } from "next/font/google";
import "./globals.scss";

const urbanist = Urbanist({
  variable: "--font-urbanist",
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
      <head>
        <meta name="theme-color" content="#ffffff" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="default"
        />
        <meta name="apple-mobile-web-app-title" content="AH Engineering" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://cdn.brevo.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://cdn.brevo.com" />
        <link
          rel="icon"
          href="/assets/images/Favicon_AHE.svg"
          sizes="32x32"
        />
      </head>
      <body className={`${urbanist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
