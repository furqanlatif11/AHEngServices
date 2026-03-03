import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial Automation & Instrumentation Experts | A. H. Engineering",
  description: "Top industrial automation company in Pakistan offering PLC, SCADA, instrumentation, and full system installation for sugar, textile, and flour mills.",
  path: "/",
  keywords: [
    "Industrial Automation Pakistan",
    "PLC SCADA Installation",
    "Instrumentation Suppliers",
    "Electrical Panel Installation",
    "Automation Solutions for Mills",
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
