import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial Automation & Commissioning Services | A.H. Engineering Services Pakistan",
  description:
    "Professional industrial automation services in Pakistan including PLC & SCADA integration, control panel installation, field instrumentation, and expert plant commissioning for process industries.",
  path: "/services",
  keywords: [
    "Industrial Automation Services Pakistan",
    "PLC SCADA Integration Services",
    "Commissioning Services Pakistan",
    "Control Panel Installation",
    "Field Instrumentation Services",
    "Plant Automation Services",
    "Industrial Control Systems",
    "System Integration Services",
  ],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
