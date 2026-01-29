import type { Metadata } from "next";

// Metadata for SEO & Social Sharing
export const metadata: Metadata = {
  title: "Commissioning Services | A. H. Engineering Services",
  description:
    "Ensure seamless, risk-aware commissioning of your industrial automation systems with A. H. Engineering Services. Expert engineers guarantee safe, efficient, and fully operational setups.",
  keywords: [
    "Industrial Commissioning",
    "Automation Services",
    "System Commissioning",
    "Industrial Safety",
    "PLC Commissioning",
    "Plant Risk Management",
    "A. H. Engineering Services"
  ],
  openGraph: {
    title: "Commissioning Services | A. H. Engineering Services",
    description:
      "Partner with A. H. Engineering Services for expert commissioning of industrial automation systems. Minimize operational risk and ensure smooth plant performance.",
    url: "https://wwww.ahengineeringservices.com/service/commissioning",
    images: [
      {
        url: "/assets/images/commissioningCoverImage.webp",
        width: 1200,
        height: 630,
        alt: "Commissioning Services - A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commissioning Services | A. H. Engineering Services",
    description:
      "Expert commissioning services for industrial automation. Safe, efficient, and risk-aware setups by A. H. Engineering Services.",
    images: ["/assets/images/commissioningCoverImage.webp"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
  },
};

export default function CommissioningLayout({ children }: { children: React.ReactNode }) {
  return <main>{children}</main>;
}
