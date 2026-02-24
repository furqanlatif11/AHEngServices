import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial Transmitters for Automation – A. H. Engineering Services",
  description:
    "Request a quote for high-quality industrial transmitters. Trusted by leading industries for automation, process control, and reliability.",
  path: "/products/transmitters",
  keywords: ["Transmitters", "Pressure Transmitters", "Process Control"],
});

// **Remove <html> and <body> here**
export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
