import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial PLC & SCADA Commissioning Services | A. H. Engineering",
  description: "Expert commissioning of PLC, SCADA, and industrial automation systems for sugar, textile, and flour mills in Pakistan. Ensure safety, precision, and uptime.",
  path: "/service/commissioning",
  keywords: [
    "Industrial Commissioning Pakistan",
    "PLC SCADA Commissioning",
    "Automation System Testing",
    "Factory Automation Services",
    "Industrial Control System Setup",
    "Plant Safety and Risk Management",
  ],
});

export default function CommissioningLayout({ children }: { children: React.ReactNode }) {
  return <main>{children}</main>;
}
