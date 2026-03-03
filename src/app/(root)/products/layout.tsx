import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial Automation Products Supplier in Pakistan | Valves & Transmitters",
  description:
    "Supplier of industrial automation products in Pakistan including control valves, pressure & temperature transmitters, instrumentation equipment, and automation components. Fast quotation within 24 hours.",
  path: "/products",
  keywords: [
    "Industrial Automation Products Pakistan",
    "Control Valves Supplier Pakistan",
    "Pressure Transmitters Pakistan",
    "Instrumentation Equipment Supplier",
    "Automation Components Pakistan",
    "Industrial Valves and Transmitters"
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
