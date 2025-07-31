import { Urbanist } from "next/font/google";
import type { Metadata } from "next";
import "./globals.scss";
import Navbar from "./(root)/_components/navbar";
import Footer from "./(root)/_components/footer";
import BackToTopButton from "./(root)/_components/top-button";
import WhatsappButton from "./(root)/_components/whatsapp-btn";
import { Toaster } from "react-hot-toast";
import { SpeedInsights } from "@vercel/speed-insights/next";

const urbanist = Urbanist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-exo-2",
});

export const metadata: Metadata = {
  title:
    "A.H. Engineering Services | Reliable Industrial Solutions Providing Company",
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
      "A.H. Engineering Services | Reliable Industrial Solutions Providing Company",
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
      "A. H. Engineering Services | Reliable Industrial Solutions Providing Company",
    description:
      "Providing top-notch industrial solutions with automation and expertise.",
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/Favicon_AHE.svg",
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
    <html lang="en" className={urbanist.variable}>
      <head>
        <link rel="icon" href="/assets/images/Favicon_AHE.png" sizes="32x32" />

        {/* Google Analytics (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-QM66QKG5RQ"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-QM66QKG5RQ');
      `,
          }}
        />

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-T37ZMWZX');`,
          }}
        />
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
