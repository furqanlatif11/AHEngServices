import type { Metadata } from "next";
import Sidebar from "./components/sidebar";
import { DashboardQueryProvider } from "./query-provider";
import { Toaster } from "react-hot-toast";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../lib/authOptions";

export const metadata: Metadata = {
  title: "Dashboard | A.H. Engineering Services",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // ✅ No session → redirect to login
  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <div className="dash-scope flex h-screen overflow-hidden">
      <DashboardQueryProvider>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex min-h-0 min-w-0 flex-col flex-1">
        {/* Topbar */}
        {/* <Topbar /> */}

        {/* Page content */}
        <main className="relative flex-1 p-4 overflow-y-auto">{children}</main>
        <Toaster position="bottom-right" reverseOrder={false} />
      </div>
      </DashboardQueryProvider>
    </div>
  );
}
