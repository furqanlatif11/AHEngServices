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

export function QuotationsSection({ quotations, loading }: QuotationsSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilterType>("all");

  const filteredQuotations = quotations.filter(q => {
    const matchesSearch = q.quoteTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         q.quoteNo.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (timeFilter === 'all') return true;
    
    const quoteDate = new Date(q.createdAt);
    const now = new Date();
    
    switch (timeFilter) {
      case 'today':
        return quoteDate.toDateString() === now.toDateString();
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return quoteDate >= weekAgo;
      case 'month':
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return quoteDate >= monthAgo;
      default:
        return true;
    }
  });

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Simple Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b bg-primaryBlue border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <FileText size={20} className="text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Recent Quotations</h2>
            <p className="text-sm text-white">{quotations.length} total</p>
          </div>
        </div>
        <Link 
          href="/dashboard/quotations/all-quotations"
          className="flex items-center gap-1 text-sm font-semibold text-white"
        >
          View All <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Compact Search & Filter */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search quotations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value as TimeFilterType)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <QuotationCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredQuotations.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No Quotations Found"
            description="No quotations match your search criteria."
            actionLabel="Create Quotation"
            actionLink="/dashboard/quotations/create-quotation"
          />
        ) : (
          <div className="space-y-4">
            {filteredQuotations.slice(0, 6).map((q) => (
              <QuotationCard key={q.quoteNo} {...q} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}