import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | AH Engineering Services",
  description:
    "Explore our portfolio of successful industrial automation and control system implementations across diverse industries.",
  openGraph: {
    title: "Projects | AH Engineering Services",
    description:
      "Explore our portfolio of successful industrial automation and control system implementations.",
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
