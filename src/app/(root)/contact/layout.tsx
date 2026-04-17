import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Contact Industrial Automation Experts in Pakistan | A.H. Engineering Services",
  description:
    "Contact A.H. Engineering Services for industrial automation solutions, control valves, transmitters, PLC & SCADA systems. Get expert consultation and fast quotations within 24 hours.",
  path: "/contact",
  keywords: [
    "Contact Automation Company Pakistan",
    "Industrial Automation Inquiry",
    "Control Valves Supplier Contact",
    "PLC SCADA Services Pakistan",
    "Instrumentation Company Lahore",
    "Get Automation Quote",
    "Industrial Engineering Consultation",
  ],
});

export default function ContactLayout({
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
