import { useState } from "react";
import { Search, FileText, ArrowRight } from "lucide-react";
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
    <section className="card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft">
            <FileText size={18} className="text-brand" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-text">
              Recent Quotations
            </h2>
            <p className="num text-[13px] text-muted">
              {quotations.length} total quotations
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/quotations/all-quotations"
          className="group inline-flex items-center gap-1 text-[13px] font-medium text-brand transition-colors hover:text-brand/80"
        >
          View all
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 border-t border-line px-6 pb-4 pt-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by quote # or client..."
            className="h-10 w-full rounded-lg border border-line bg-canvas pl-9 pr-3 text-sm text-text placeholder:text-muted transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
          />
        </div>

        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value as TimeFilterType)}
          className="h-10 rounded-lg border border-line bg-canvas px-3 text-sm text-text transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          <option value="all">All time</option>
          <option value="today">Today</option>
          <option value="week">Last 7 days</option>
          <option value="month">Last 30 days</option>
        </select>
      </div>

      {/* List */}
      <div className="thin-scroll max-h-[480px] overflow-y-auto border-t border-line">
        {loading ? (
          <div className="space-y-1 p-2">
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
          <div className="px-2 py-1">
            {filteredQuotations.slice(0, 6).map((q) => (
              <div
                key={q.quoteNo}
                className="border-b border-line py-0.5 last:border-0"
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
