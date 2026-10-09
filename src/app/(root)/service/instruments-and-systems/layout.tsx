import { getServiceMetadata } from "../service-data";

export const metadata = getServiceMetadata("instruments-and-systems");

export default function InstrumentsAndSystemsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
