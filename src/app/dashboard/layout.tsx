import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";
import { Toaster } from "react-hot-toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Topbar */}
        <Topbar />

        {/* Page content */}
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
         <Toaster position="bottom-right" reverseOrder={false} />
      </div>
    </div>
  );
}
