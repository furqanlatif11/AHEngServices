import { buildSeoMetadata } from "@/lib/seo";
import Breadcrumbs from "../_components/breadcrumbs";

export const metadata = buildSeoMetadata({
  title: "Industrial Automation Products Supplier Pakistan | Valves & Transmitters",
  description:
    "Supplier of premium industrial automation products in Pakistan including control valves, pressure & temperature transmitters, instrumentation equipment, and automation components. Fast quotation within 24 hours.",
  path: "/products",
  keywords: [
    "Industrial Automation Products Pakistan",
    "Control Valves Supplier Pakistan",
    "Pressure Transmitters Pakistan",
    "Temperature Transmitters",
    "Instrumentation Equipment Supplier",
    "Automation Components Pakistan",
    "Industrial Valves and Transmitters",
    "Process Instrumentation Products",
  ],
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs />
      {children}
    </>
  );
}
