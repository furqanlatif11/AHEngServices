import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Our Services - A. H. Engineering Services",
  description: "Explore the range of industrial automation and engineering services offered by A.H. Engineering Services.",
  path: "/services",
  keywords: ["Industrial Services", "Automation", "Engineering", "Commissioning", "Installation", "PLC"],
});

// **Remove <html> and <body> here**
export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
