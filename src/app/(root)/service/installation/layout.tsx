import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Installation Services | A. H. Engineering Services",
  description: "Professional installation of automation control systems, instruments and electrical panels with skilled engineers and precise documentation.",
  path: "/service/installation",
  keywords: [
    "Automation Installation",
    "Industrial Installations",
    "Control System Setup",
    "Electrical Panel Installation",
    "Instrument Installation",
  ],
});

// **Remove <html> and <body> here**
export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
