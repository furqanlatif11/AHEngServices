import { getServiceMetadata } from "../service-data";

export const metadata = getServiceMetadata("installation");

export default function InstallationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
