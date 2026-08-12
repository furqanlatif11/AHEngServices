import { Urbanist } from "next/font/google";
import type { Metadata } from "next";
import "../globals.scss";
import { Toaster } from "react-hot-toast";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import Navbar from "./_components/navbar";
import Footer from "./_components/footer";
import BackToTopButton from "./_components/top-button";
import WhatsappButton from "./_components/whatsapp-btn";

const urbanist = Urbanist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-exo-2",
});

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
        type: "image/webp",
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
  alternates: {
    canonical: "https://www.ahengineeringservices.com/",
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
    <html lang="en" className={urbanist.variable}>
      <head>
        <>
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

          {/* Preconnect to external resources */}
          <link rel="preconnect" href="https://www.googletagmanager.com" />
          <link rel="preconnect" href="https://cdn.brevo.com" />
          <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
          <link rel="dns-prefetch" href="https://cdn.brevo.com" />
          
          <link
            rel="icon"
            href="/assets/images/Favicon_AHE.svg"
            sizes="32x32"
          />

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
                name: "A.H. Engineering Services",
                url: "https://www.ahengineeringservices.com",
                logo: "https://www.ahengineeringservices.com/assets/images/logo.svg",
                description:
                  "Leading provider of industrial automation solutions including PLC & SCADA systems, control valves, and commissioning services in Pakistan.",
                sameAs: [
                  "https://www.facebook.com/ahengineeringservices",
                  "https://www.linkedin.com/company/ahengineeringservices",
                ],
                contactPoint: [
                  {
                    "@type": "ContactPoint",
                    telephone: "+92-21-111-244-244",
                    contactType: "customer service",
                    areaServed: "PK",
                    availableLanguage: ["en", "ur"],
                  },
                ],
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Lahore, Punjab",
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
                telephone: "+92-21-111-244-244",
                url: "https://www.ahengineeringservices.com",
              }),
            }}
          />
        </>
      </head>

      <body className="antialiased">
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
      </body>
    </html>
  );
}
