import { useState } from "react";
import { Search, FileText, ArrowUpRight } from "lucide-react";
import { EmptyState } from "../common/EmptyState";
import { QuotationCardSkeleton } from "../common/LoadingSkeletons";
import { QuotationCard } from "./QuotationCard";
import Link from "next/link";

interface Quotation {
  quoteNo: string;
  quoteTo: string;
  grandTotal: number;
  status: string;
  createdAt: string;
}
type TimeFilterType = "all" | "today" | "week" | "month";

interface QuotationsSectionProps {
  quotations: Quotation[];
  loading: boolean;
}

export function QuotationsSection({
  quotations,
  loading,
}: QuotationsSectionProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [timeFilter, setTimeFilter] = useState<TimeFilterType>("all");

  const filteredQuotations = quotations.filter((q) => {
    const matchesSearch =
      q.quoteTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.quoteNo.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;
    if (timeFilter === "all") return true;

    const quoteDate = new Date(q.createdAt);
    const now = new Date();

    if (timeFilter === "today")
      return quoteDate.toDateString() === now.toDateString();

    if (timeFilter === "week")
      return quoteDate >= new Date(now.getTime() - 7 * 86400000);

    if (timeFilter === "month")
      return quoteDate >= new Date(now.getTime() - 30 * 86400000);

    return true;
  });

  return (
    <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-blue-50">
            <FileText size={18} className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Quotations
            </h2>
            <p className="text-sm text-slate-500">
              {quotations.length} total quotations
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/quotations/all-quotations"
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition"
        >
          View all
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Controls */}
      <div className="px-6 pb-5 flex flex-col md:flex-row md:items-center gap-3 border-t border-slate-100 pt-4">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by quote # or client..."
            className="w-full h-10 pl-9 pr-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          />
        </div>

        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value as TimeFilterType)}
          className="h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="all">All time</option>
          <option value="today">Today</option>
          <option value="week">Last 7 days</option>
          <option value="month">Last 30 days</option>
        </select>
      </div>

      {/* List */}
      <div className="border-t border-slate-100">
        {loading ? (
          <div className="p-6 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <QuotationCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredQuotations.length === 0 ? (
          <div className="p-10">
            <EmptyState
              icon={FileText}
              title="No quotations found"
              description="Try adjusting your filters or create a new quotation."
              actionLabel="Create Quotation"
              actionLink="/dashboard/quotations/create-quotation"
            />
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredQuotations.slice(0, 6).map((q) => (
              <div
                key={q.quoteNo}
                className="px-6 py-4 hover:bg-slate-50 transition-colors duration-200"
              >
                <QuotationCard {...q} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
