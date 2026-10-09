import { getServiceMetadata } from "../service-data";

export const metadata = getServiceMetadata("panel-design");

export default function PanelDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
