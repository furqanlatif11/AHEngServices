import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  // Redirect if not logged in
  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white h-full overflow-auto">
      <h1 className="text-2xl font-semibold">
        Welcome, {session.user?.name || "User"}!
      </h1>
      <p className="mt-2 text-gray-600">Overview of your business here.</p>
    </div>
  );
}
