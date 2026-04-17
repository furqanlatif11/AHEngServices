import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "PLC & SCADA Commissioning Services Pakistan | A.H. Engineering Services",
  description:
    "Expert commissioning of PLC, SCADA, and industrial automation systems for process industries in Pakistan. Ensure system safety, precision, optimal performance, and regulatory compliance.",
  path: "/service/commissioning",
  keywords: [
    "Industrial Commissioning Pakistan",
    "PLC SCADA Commissioning Services",
    "Automation System Testing",
    "Factory Automation Commissioning",
    "Industrial Control System Setup",
    "Plant Safety Management",
    "Commissioning Services Pakistan",
    "System Integration & Commissioning",
  ],
});

export default function CommissioningLayout({ children }: { children: React.ReactNode }) {
  return <main>{children}</main>;
}
