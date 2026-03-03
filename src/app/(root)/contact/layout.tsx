import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Contact Industrial Automation Experts in Pakistan | A. H. Engineering Services",
  description:
    "Contact A. H. Engineering Services for industrial automation, control valves, transmitters, PLC & SCADA solutions across Pakistan. Get expert consultation within 24 hours.",
  path: "/contact",
  keywords: [
    "Industrial Automation Pakistan",
    "Contact Automation Company",
    "Control Valves Supplier Pakistan",
    "PLC SCADA Services Pakistan",
    "Instrumentation Company Lahore"
  ],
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
