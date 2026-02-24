import { buildSeoMetadata } from "@/lib/seo";

export const metadata = buildSeoMetadata({
  title: "Contact Us | A. H. Engineering Services",
  description:
    "Get in touch with A. H. Engineering Services for expert industrial automation solutions, product inquiries, and service consultations.",
  path: "/contact",
  keywords: ["Contact A.H. Engineering", "Get in touch", "Support"],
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
