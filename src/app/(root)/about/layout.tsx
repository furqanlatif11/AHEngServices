import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial Automation Company in Pakistan | About A. H. Engineering Services",
  description:
    "A. H. Engineering Services is a leading industrial automation company in Pakistan specializing in control valves, transmitters, PLC, SCADA, and commissioning solutions for process industries.",
  path: "/about",
  keywords: [
    "Industrial Automation Company Pakistan",
    "Instrumentation Company Lahore",
    "PLC SCADA Experts Pakistan",
    "Control Valve Specialists",
    "Industrial Engineering Services Pakistan"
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
