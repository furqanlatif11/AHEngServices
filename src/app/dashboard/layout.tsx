import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";
import { Toaster } from "react-hot-toast";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../lib/authOptions";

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
    <div className="flex h-screen ">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Topbar */}
        {/* <Topbar /> */}

        {/* Page content */}
        <main className="flex-1 p-4 overflow-y-auto">{children}</main>
        <Toaster position="bottom-right" reverseOrder={false} />
      </div>
    </div>
  );
}
