import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Commissioning Services | A. H. Engineering Services",
  description:
    "Ensure seamless, risk-aware commissioning of your industrial automation systems with A. H. Engineering Services.",
  path: "/service/commissioning",
  keywords: [
    "Industrial Commissioning",
    "Automation Services",
    "System Commissioning",
    "Industrial Safety",
    "PLC Commissioning",
    "Plant Risk Management",
  ],
});

export default function CommissioningLayout({ children }: { children: React.ReactNode }) {
  return <main>{children}</main>;
}
