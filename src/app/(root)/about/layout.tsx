import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "About Industrial Automation Company | A.H. Engineering Services Pakistan",
  description:
    "A.H. Engineering Services is a leading industrial automation company in Pakistan specializing in PLC, SCADA systems, control valves, transmitters, and comprehensive commissioning solutions for process industries.",
  path: "/about",
  keywords: [
    "Industrial Automation Company Pakistan",
    "Instrumentation Company Lahore",
    "PLC SCADA Experts Pakistan",
    "Control Valve Specialists",
    "Industrial Engineering Services Pakistan",
    "Automation Solutions Provider",
    "Industrial Technology Company",
  ],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
