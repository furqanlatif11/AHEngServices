// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.scss";


export const metadata: Metadata = {
  title:
    "Dashboard - A.H. Engineering Services | Manage Customers, Projects, and Invoices",
  description:
    "Providing top-notch industrial solutions with automation and expertise.",
  keywords: [
    "Industrial Solutions",
    "Automation",
    "Engineering Services",
    "AH Engineering",
    "SCADA",
    "PLC",
  ],
  openGraph: {
    title:
      "A.H. Engineering Services | Reliable Industrial Automation Solutions Providing Company",
    description:
      "Providing top-notch industrial solutions with automation and expertise.",
    url: "https://ahengineeringservices.com/",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "A. H. Engineering Services | Reliable Industrial Automation Solutions Providing Company",
    description:
      "Providing top-notch industrial solutions with automation and expertise.",
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
