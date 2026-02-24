// app/not-found.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "404 - Page Not Found | A.H. Engineering Services",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.ahengineeringservices.com/" },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
      <Image
        src="/assets/images/faviocn_Ahe_svg.svg"
        alt="A. H. Engineering Services"
        width={64}
        height={64}
        className="mb-6"
      />

      <h1 className="text-5xl font-bold text-red-600 mb-4">404 - Page Not Found</h1>

      <p className="text-lg max-w-xl mb-6">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.<br />
        A. H. Engineering Services is your trusted partner in industrial solutions—let&apos;s get you back on track.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-full text-white font-medium"
      >
        <ArrowLeft size={20} />
        Return to Homepage
      </Link>

      <div className="mt-10 text-sm text-gray-400">
        Need assistance? <Link href="/contact" className="underline hover:text-white">Contact Us</Link>
      </div>
    </main>
  );
}
