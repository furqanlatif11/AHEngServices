import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title:
    "Industrial Gauges Supplier in Pakistan | Pressure, Temperature & Vacuum",
  description:
    "Buy industrial gauges in Pakistan including pressure, temperature, vacuum & compound gauges. Trusted supplier for oil, gas, textile & sugar industries.",
  path: "/products/gauges",
  keywords: ["Gauges", "Pressure Gauges", "Temperature Gauges", "Vacuum Gauges"],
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
