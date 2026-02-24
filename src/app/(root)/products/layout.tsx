import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Products - A. H. Engineering Services",
  description:
    "Get Quotation of the required products within 24 Hrs - your trusted partner in industrial solutions.",
  path: "/products",
  keywords: ["Industrial Products", "Automation Components", "Transmitters", "Valves", "Engineering Solutions"],
});


// **Remove <html> and <body> here**
export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
