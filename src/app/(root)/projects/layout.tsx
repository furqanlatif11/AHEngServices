import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Automation Projects in Pakistan | PLC & SCADA Installations",
  description:
    "View our completed industrial automation projects in Pakistan including PLC & SCADA integration, control panel installation, instrumentation, and plant commissioning for process industries.",
  openGraph: {
    title: "Industrial Automation Projects in Pakistan | A.H. Engineering Services",
    description:
      "Portfolio of PLC, SCADA, instrumentation, and industrial automation projects successfully delivered across Pakistan.",
    type: "website",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
