"use client";

import Link from "next/link";
import { FileText, ClipboardList } from "lucide-react";
import { Quotation } from "@/types/quotation";

interface QuotationSummaryCardsProps {
  quotations: Quotation[];
}

export default function QuotationSummaryCards({ quotations }: QuotationSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div className="p-6 bg-primaryBlue rounded-2xl shadow hover:shadow-md transition">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-primaryBlue rounded-xl">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Create New</h3>
            <p className="text-sm text-white">Start a new quotation</p>
          </div>
        </div>
        <Link
          href="/dashboard/quotations/create-quotation"
          className="inline-block mt-6 px-4 py-2 text-sm w-full text-center font-medium bg-white text-primaryBlue rounded-lg hover:bg-blue-100"
        >
          Create +
        </Link>
      </div>

      <div className="p-6 bg-gray-900 rounded-2xl shadow hover:shadow-md transition">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-800 text-white rounded-xl">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Manage Quotations
            </h3>
            <p className="text-sm text-gray-300">
              View, edit or delete existing quotations
            </p>
          </div>
        </div>
        <Link
          href="/dashboard/quotations/all-quotations"
          className="inline-block mt-6 px-4 py-2 text-sm w-full text-center font-medium bg-white text-gray-900 rounded-lg hover:bg-gray-200"
        >
          Manage
        </Link>
      </div>

      <div className="p-6 bg-green-600 rounded-2xl shadow hover:shadow-md transition">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-xl">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Total Quotations
            </h3>
            <p className="text-sm text-white">All saved quotations</p>
          </div>
        </div>
        <p className="mt-4 text-5xl font-bold text-white">
          {quotations.length}
        </p>
      </div>
    </div>
  );
}