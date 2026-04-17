import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Industrial Automation & System Installation Services | A. H. Engineering",
  description: "Expert installation of PLC, SCADA, instrumentation, control panels, and full industrial automation systems for process industries in Pakistan.",
  path: "/service/installation",
  keywords: [
    "Industrial System Installation Pakistan",
    "PLC SCADA Installation",
    "Control Panel Installation",
    "Instrumentation Installation Services",
    "Automation System Installation Lahore",
    "Factory Automation Installation Pakistan",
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
