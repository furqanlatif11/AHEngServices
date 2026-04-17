import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Professional PLC Programming & Automation Solutions | A.H. Engineering",
  description:
    "Expert PLC programming and automation logic development for industrial facilities in Pakistan. Custom control systems, system optimization, and technical support for reliable factory automation.",
  path: "/service/plc-programming",
  keywords: [
    "PLC Programming Services Pakistan",
    "Industrial Automation Logic Development",
    "PLC Control Systems Programming",
    "Factory Automation Solutions",
    "Custom PLC Programming",
    "Automation System Development",
    "Industrial Control Programming",
    "Siemens PLC Programming",
  ],
});

export default function PLCProgrammingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
    </>
  );
}
