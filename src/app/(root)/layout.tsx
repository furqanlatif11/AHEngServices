import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import Navbar from "./_components/navbar";
import Footer from "./_components/footer";
import BackToTopButton from "./_components/top-button";
import WhatsappButton from "./_components/whatsapp-btn";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ahengineeringservices.com"),
  title:
    "A.H. Engineering Services | Industrial Automation & Control Systems Pakistan",
  description:
    "Leading provider of industrial automation solutions including PLC & SCADA systems, control valves, transmitters, and commissioning services for process industries in Pakistan.",
  keywords: [
    "Industrial Automation Pakistan",
    "PLC SCADA Systems",
    "Control Valves Supplier",
    "Pressure Transmitters",
    "Industrial Commissioning",
    "Automation Solutions",
    "Engineering Services Lahore",
    "Process Industry Automation",
    "Instrumentation Equipment",
    "Plant Automation",
  ],
  authors: [{ name: "A.H. Engineering Services" }],
  creator: "A.H. Engineering Services",
  publisher: "A.H. Engineering Services",
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title:
      "A.H. Engineering Services | Industrial Automation Solutions Pakistan",
    description:
      "Expert industrial automation provider offering PLC, SCADA, control systems, and commissioning services across Pakistan.",
    url: "https://www.ahengineeringservices.com/",
    siteName: "A.H. Engineering Services",
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.jpg",
        width: 1200,
        height: 630,
        alt: "A.H. Engineering Services - Industrial Automation Solutions",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ahengineeringservices",
    title: "A.H. Engineering Services | Industrial Automation Solutions",
    description:
      "Leading provider of PLC, SCADA, and industrial control systems in Pakistan.",
    creator: "@ahengineeringservices",
    images: ["/assets/images/ahEngineeringServicesOGImage.jpg"],
  },
  icons: {
    icon: "/assets/images/faviocn_Ahe_svg.svg",
    apple: "/assets/images/faviocn_Ahe_svg.svg",
  },
  category: "Technology",
  classification: "Industrial Automation & Engineering Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-QM66QKG5RQ"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-QM66QKG5RQ');
    `}
      </Script>

      {/* Google Tag Manager */}
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-T37ZMWZX');
    `}
      </Script>

      {/* Brevo SDK */}
      <Script
        src="https://cdn.brevo.com/js/sdk-loader.js"
        strategy="afterInteractive"
      />
      <Script id="brevo-init" strategy="afterInteractive">
        {`
      window.Brevo = window.Brevo || [];
      Brevo.push([
        "init",
        {
          client_key: "kvnyfx1iswjgsy7qfxkibmf2"
        }
      ]);
    `}
      </Script>

      {/* Organization Structured Data for SEO */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://www.ahengineeringservices.com/#organization",
            name: "A.H. Engineering Services",
            url: "https://www.ahengineeringservices.com",
            logo: "https://www.ahengineeringservices.com/assets/images/logo.svg",
            description:
              "Leading provider of industrial automation solutions including PLC & SCADA systems, control valves, and commissioning services in Pakistan.",
            sameAs: [
              "https://www.facebook.com/profile.php?id=61579167981223",
              "https://www.linkedin.com/company/ah-engineering-services/",
            ],
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+92-321-8468477",
                email: "sales@ahengineeringservices.com",
                contactType: "customer service",
                areaServed: "PK",
                availableLanguage: ["en", "ur"],
              },
            ],
            address: {
              "@type": "PostalAddress",
              addressLocality: "Lahore",
              addressRegion: "Punjab",
              addressCountry: "PK",
            },
          }),
        }}
      />

      {/* Company LocalBusiness Schema */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://www.ahengineeringservices.com/#business",
            name: "A.H. Engineering Services",
            image:
              "https://www.ahengineeringservices.com/assets/images/logo.svg",
            description:
              "Industrial automation company providing PLC, SCADA, and control systems.",
            address: {
              "@type": "PostalAddress",
              addressCountry: "PK",
              addressLocality: "Lahore",
            },
            telephone: "+92-321-8468477",
            email: "sales@ahengineeringservices.com",
            url: "https://www.ahengineeringservices.com",
            parentOrganization: {
              "@id": "https://www.ahengineeringservices.com/#organization",
            },
          }),
        }}
      />

      {/* Google Tag Manager (noscript fallback) */}
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-T37ZMWZX"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>
      </noscript>

      <Navbar />
      <main>{children}</main>
      <Footer />
      <BackToTopButton />
      <WhatsappButton />
      <Toaster position="top-center" />
      <SpeedInsights />
    </>
  );
}
