"use client";

import Link from "next/link";
import { FileText, ClipboardList } from "lucide-react";
import { Quotation } from "@/types/quotation";

interface QuotationSummaryCardsProps {
  quotations: Quotation[];
}

export default function QuotationSummaryCards({ quotations }: QuotationSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6">
      {/* Create New */}
      <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-500 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white group-hover:scale-105 transition">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Create New</h3>
            <p className="text-sm text-white/80">Start a new quotation</p>
          </div>
        </div>
        <Link
          href="/dashboard/quotations/create-quotation"
          className="mt-6 inline-block w-full text-center px-4 py-2 rounded-lg bg-white text-blue-600 font-medium hover:bg-blue-100 transition"
        >
          Create +
        </Link>
      </div>

      {/* Manage Quotations */}
      <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm text-white group-hover:scale-105 transition">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Manage Quotations</h3>
            <p className="text-sm text-gray-400">View, edit or delete existing</p>
          </div>
        </div>
        <Link
          href="/dashboard/quotations/all-quotations"
          className="mt-6 inline-block w-full text-center px-4 py-2 rounded-lg bg-white text-gray-900 font-medium hover:bg-gray-200 transition"
        >
          Manage
        </Link>
      </div>

      {/* Total Quotations */}
      <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-500 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white group-hover:scale-105 transition">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Total Quotations</h3>
            <p className="text-sm text-white/80">All saved quotations</p>
          </div>
        </div>
        <p className="mt-6 text-5xl font-bold tracking-tight text-white drop-shadow-sm">
          {quotations.length}
        </p>
      </div>
    </div>
  );
}
