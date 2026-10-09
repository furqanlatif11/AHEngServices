import { getServiceMetadata } from "../service-data";

export const metadata = getServiceMetadata("commissioning");

export default function CommissioningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
