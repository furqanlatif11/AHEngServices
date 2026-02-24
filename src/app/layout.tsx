// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.scss";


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
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title:
      "Dashboard - A.H. Engineering Services",
    description:
      "Private dashboard area for authenticated users.",
    url: "https://www.ahengineeringservices.com/dashboard",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.webp",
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
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
