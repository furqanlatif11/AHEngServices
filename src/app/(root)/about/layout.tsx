import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "About Us | A. H. Engineering Services",
  description:
    "Learn more about A. H. Engineering Services – our mission, vision, and commitment to delivering excellence in industrial automation and engineering solutions.",
  path: "/about",
  keywords: ["About A.H. Engineering", "Company Info", "Industrial Automation"],
});

// **Remove <html> and <body> here**
export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
