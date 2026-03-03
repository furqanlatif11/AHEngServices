import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial PLC Programming & Automation Solutions | A. H. Engineering",
  description: "Expert PLC programming and automation logic development for sugar, textile, and flour mills in Pakistan. Reliable, custom control systems for industrial automation.",
  path: "/service/plc-programming",
  keywords: [
    "Industrial PLC Programming Pakistan",
    "Automation Logic Development",
    "PLC Control Systems",
    "Factory Automation Services",
    "Custom PLC Solutions",
    "Industrial Automation Pakistan",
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
