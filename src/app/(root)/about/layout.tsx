import { Metadata } from "next";
import RootLayout from "@/app/layout";

export const metadata: Metadata = {
  title: "About Us | My Next.js App",
  description: "Learn more about our company and mission.",
  openGraph: {
    title: "About Us | My Next.js App",
    description: "Discover more about our company.",
    url: "https://yourdomain.com/about",
    images: [
      {
        url: "https://yourdomain.com/og-about.jpg",
        alt: "About Us Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | My Next.js App",
    description: "Learn more about our company and mission.",
    images: ["https://yourdomain.com/twitter-about.jpg"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootLayout>
      <div className="about-page-layout">
        {children}
      </div>
    </RootLayout>
  );
}
