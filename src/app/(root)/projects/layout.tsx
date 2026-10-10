import { Metadata } from "next";
import Script from "next/script";

const BASE_URL = "https://www.ahengineeringservices.com";

export const metadata: Metadata = {
  title: "Industrial Automation Projects Portfolio | PLC & SCADA Case Studies Pakistan",
  description:
    "Explore our portfolio of completed industrial automation projects in Pakistan, including PLC & SCADA integration, control panel installation, instrumentation, and plant commissioning for various process industries.",
  keywords: [
    "Industrial Automation Projects",
    "PLC SCADA Projects Pakistan",
    "Control Panel Projects",
    "Instrumentation Projects",
    "Factory Automation Case Studies",
    "Industrial Commissioning Projects",
    "Process Industry Solutions",
  ],
  openGraph: {
    title: "Industrial Automation Projects Portfolio | A.H. Engineering Services",
    description:
      "View completed industrial automation projects including PLC, SCADA, and control system implementations across Pakistan.",
    type: "website",
    url: `${BASE_URL}/projects`,
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.jpg",
        width: 1200,
        height: 630,
        alt: "Industrial Automation Projects Portfolio",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Automation Projects Portfolio",
    description: "View our completed PLC, SCADA, and industrial automation projects.",
    images: ["/assets/images/ahEngineeringServicesOGImage.jpg"],
  },
  alternates: {
    canonical: `${BASE_URL}/projects`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Industrial Automation Projects Portfolio",
    description:
      "Portfolio of completed industrial automation projects including PLC, SCADA, control systems, and commissioning across Pakistan.",
    url: `${BASE_URL}/projects`,
    publisher: {
      "@type": "Organization",
      name: "A.H. Engineering Services",
      url: BASE_URL,
      logo: `${BASE_URL}/assets/images/logo.svg`,
    },
  };

  return (
    <>
      <Script
        id="projects-collection-schema"
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema),
        }}
      />
      {children}
    </>
  );
}
