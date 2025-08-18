import Link from "next/link";

export default function QuotationsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Quotations</h1>
        <Link
          href="/dashboard/quotations/create-quotation"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          + Add Quotation
        </Link>
      </div>

      {/* Later: Table of quotations */}
      <div className="text-gray-500">No quotations yet.</div>
    </div>
  );
}
