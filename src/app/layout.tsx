// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.scss";


export const metadata: Metadata = {
  title: "AH Engineering Services",
  description: "Industrial Automation & Services Dashboard",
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
