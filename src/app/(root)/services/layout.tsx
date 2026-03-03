import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial Automation & Commissioning Services in Pakistan | A. H. Engineering Services",
  description:
    "Professional industrial automation services in Pakistan including PLC & SCADA integration, control panel installation, field instrumentation, and plant commissioning for process industries.",
  path: "/services",
  keywords: [
    "Industrial Automation Services Pakistan",
    "PLC SCADA Integration",
    "Commissioning Services Pakistan",
    "Control Panel Installation",
    "Instrumentation Services Lahore",
    "Plant Automation Company Pakistan"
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
