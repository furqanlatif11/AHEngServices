import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "PLC Programming Services | A. H. Engineering Services",
  description: "Custom PLC programming and automation logic development tailored to your industrial process requirements.",
  path: "/service/plc-programming",
  keywords: [
    "PLC Programming",
    "Automation Logic",
    "Industrial Automation",
    "Control Systems",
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
