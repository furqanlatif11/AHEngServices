import { getServiceMetadata } from "../service-data";

export const metadata = getServiceMetadata("maintenance");

export default function MaintenanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
