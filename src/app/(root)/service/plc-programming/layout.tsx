import { getServiceMetadata } from "../service-data";

export const metadata = getServiceMetadata("plc-programming");

export default function PLCProgrammingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
