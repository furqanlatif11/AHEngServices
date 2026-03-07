"use client";

import { useEffect, useState, useMemo } from "react";
import {
  FileText,
  Plus,
  Filter,
  ChevronDown,
  RefreshCw,
  Users,
  AlertCircle,
  LayoutGrid,
  List,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import POTable from "./_components/POTable";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Client {
  id: string;
  clientName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
}
interface Quotation {
  id: string;
  quoteNo: string;
  grandTotal?: number;
  createdAt: string;
}
interface Attachment {
  id: string;
  url: string;
}
interface PurchaseOrder {
  id: string;
  poNumber: string;
  poDate: string;
  client: Client;
  referenceQuote?: Quotation | null;
  subTotal: number;
  gst: number;
  grandTotal: number;
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
  attachments?: Attachment[];
  createdAt: string;
  description?: string;
  deliveryDate?: string;
}
type TabType = "overview" | "recent" | "all";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function pk(n: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(n);
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return new Date(dateStr).toLocaleDateString("en-PK", {
    month: "short",
    day: "numeric",
  });
}

function getStatusConfig(status: string) {
  const map: Record<
    string,
    { label: string; dot: string; badge: string; bar: string }
  > = {
    PENDING: {
      label: "Pending",
      dot: "bg-amber-400",
      badge: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
      bar: "bg-amber-400",
    },
    APPROVED: {
      label: "Approved",
      dot: "bg-emerald-500",
      badge: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
      bar: "bg-emerald-500",
    },
    COMPLETED: {
      label: "Completed",
      dot: "bg-blue-500",
      badge: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
      bar: "bg-blue-500",
    },
    REJECTED: {
      label: "Rejected",
      dot: "bg-rose-500",
      badge: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
      bar: "bg-rose-500",
    },
  };
  return (
    map[status] ?? {
      label: status,
      dot: "bg-blue-300",
      badge: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
      bar: "bg-blue-300",
    }
  );
}

function computeAnalytics(orders: PurchaseOrder[]) {
  const subTotal = orders.reduce((s, p) => s + p.subTotal, 0);
  const totalGST = orders.reduce((s, p) => s + (p.subTotal * p.gst) / 100, 0);
  const totalAmount = subTotal + totalGST;
  return {
    totalAmount,
    totalGST,
    subTotal,
    avg: orders.length > 0 ? totalAmount / orders.length : 0,
    uniqueClients: new Set(orders.map((p) => p.client.id)).size,
    pending: orders.filter((p) => p.status === "PENDING").length,
    approved: orders.filter((p) => p.status === "APPROVED").length,
    completed: orders.filter((p) => p.status === "COMPLETED").length,
    rejected: orders.filter((p) => p.status === "REJECTED").length,
    count: orders.length,
  };
}

function getAvailableMonths(orders: PurchaseOrder[]) {
  const seen = new Map<string, { year: number; month: number }>();
  orders.forEach((p) => {
    const d = new Date(p.poDate);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (!seen.has(key))
      seen.set(key, { year: d.getFullYear(), month: d.getMonth() });
  });
  return Array.from(seen.values()).sort((a, b) =>
    b.year !== a.year ? b.year - a.year : b.month - a.month,
  );
}

function getAvailableYears(orders: PurchaseOrder[]) {
  const years = new Set<number>();
  orders.forEach((p) => years.add(new Date(p.poDate).getFullYear()));
  return Array.from(years).sort((a, b) => b - a);
}

// ─── Hero Panel ───────────────────────────────────────────────────────────────

type HeroPeriodMode = "month" | "year";
type HeroSelection =
  | { mode: "month"; year: number; month: number }
  | { mode: "year"; year: number };

function HeroPanel({
  allOrders,
  filteredOrders,
}: {
  allOrders: PurchaseOrder[];
  filteredOrders: PurchaseOrder[];
}) {
  const now = new Date();
  const availMonths = useMemo(() => getAvailableMonths(allOrders), [allOrders]);
  const availYears = useMemo(() => getAvailableYears(allOrders), [allOrders]);

  const [mode, setMode] = useState<HeroPeriodMode>("month");
  const [selection, setSelection] = useState<HeroSelection>({
    mode: "month",
    year: now.getFullYear(),
    month: now.getMonth(),
  });

  const handleModeSwitch = (m: HeroPeriodMode) => {
    setMode(m);
    if (m === "year") {
      setSelection({ mode: "year", year: availYears[0] ?? now.getFullYear() });
    } else {
      const first = availMonths[0] ?? {
        year: now.getFullYear(),
        month: now.getMonth(),
      };
      setSelection({ mode: "month", year: first.year, month: first.month });
    }
  };

  const periodOrders = useMemo(() => {
    if (selection.mode === "month") {
      return allOrders.filter((p) => {
        const d = new Date(p.poDate);
        return (
          d.getFullYear() === selection.year && d.getMonth() === selection.month
        );
      });
    }
    return allOrders.filter(
      (p) => new Date(p.poDate).getFullYear() === selection.year,
    );
  }, [allOrders, selection]);

  const stats = useMemo(() => computeAnalytics(periodOrders), [periodOrders]);
  const allStats = useMemo(() => computeAnalytics(allOrders), [allOrders]);

  const isCurrentMonth =
    selection.mode === "month" &&
    selection.year === now.getFullYear() &&
    selection.month === now.getMonth();

  const periodLabel =
    selection.mode === "month"
      ? new Date(selection.year, selection.month).toLocaleString("default", {
          month: "long",
          year: "numeric",
        })
      : String(selection.year);

  const MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return (
    <div
      className="relative rounded-3xl overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 40%, #2563eb 70%, #1e40af 100%)",
      }}
    >
      {/* Decorative layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Radial light top-right */}
        <div
          className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(147,197,253,0.18) 0%, transparent 70%)",
          }}
        />
        {/* Soft glow bottom-left */}
        <div
          className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          }}
        />
        {/* Right center shimmer */}
        <div
          className="absolute top-1/2 -translate-y-1/2 right-0 w-72 h-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 60%)",
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Diagonal shine */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%, rgba(255,255,255,0.02) 100%)",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* ── Period Selector Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-8 lg:px-10 pt-7 pb-0">
          {/* Mode toggle */}
          <div className="flex items-center gap-0.5 bg-white/10 border border-white/15 backdrop-blur-sm rounded-xl p-1">
            {(["month", "year"] as HeroPeriodMode[]).map((m) => (
              <button
                key={m}
                onClick={() => handleModeSwitch(m)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  mode === m
                    ? "bg-white text-blue-700 shadow-md shadow-blue-900/20"
                    : "text-blue-100/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {m === "month" ? "Monthly" : "Yearly"}
              </button>
            ))}
          </div>

          {/* Period pills scroller */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
            style={{ scrollbarWidth: "none" }}
          >
            {mode === "month" ? (
              availMonths.length === 0 ? (
                <span className="text-xs text-blue-300/60">No data</span>
              ) : (
                availMonths.map(({ year, month }) => {
                  const active =
                    selection.mode === "month" &&
                    selection.year === year &&
                    selection.month === month;
                  const isCur =
                    year === now.getFullYear() && month === now.getMonth();
                  return (
                    <button
                      key={`${year}-${month}`}
                      onClick={() =>
                        setSelection({ mode: "month", year, month })
                      }
                      className={`shrink-0 flex flex-col items-center px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all duration-200 border ${
                        active
                          ? "bg-white text-blue-700 border-white shadow-lg shadow-blue-900/30"
                          : "text-blue-200/70 border-white/10 hover:border-white/25 hover:text-white bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <span>{MONTH_NAMES[month]}</span>
                      <span
                        className={`text-[9px] font-semibold mt-0.5 ${active ? "text-blue-500" : "text-blue-300/50"}`}
                      >
                        {year}
                      </span>
                      {isCur && !active && (
                        <span className="w-1 h-1 rounded-full bg-cyan-300 mt-0.5 animate-pulse" />
                      )}
                    </button>
                  );
                })
              )
            ) : (
              availYears.map((year) => {
                const active =
                  selection.mode === "year" && selection.year === year;
                return (
                  <button
                    key={year}
                    onClick={() => setSelection({ mode: "year", year })}
                    className={`shrink-0 px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200 border ${
                      active
                        ? "bg-white text-blue-700 border-white shadow-lg shadow-blue-900/30"
                        : "text-blue-200/70 border-white/10 hover:border-white/25 hover:text-white bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    {year}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* ── Two-column main stats ── */}
        <div className="flex flex-col lg:flex-row lg:divide-x lg:divide-white/10 mt-5">
          {/* LEFT — KPIs */}
          <div className="flex-1 px-8 lg:px-10 pb-8">
            {/* Period label */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[11px] font-bold text-blue-200/60 uppercase tracking-[0.18em]">
                {periodLabel}
              </span>
              {isCurrentMonth && (
                <span className="inline-flex items-center gap-1 bg-cyan-400/20 text-cyan-200 text-[10px] font-bold px-2 py-0.5 rounded-full ring-1 ring-cyan-300/30 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                  Current
                </span>
              )}
            </div>

            {/* Grand total */}
            <p className="text-[2.8rem] lg:text-[3.3rem] font-bold tracking-tight text-white leading-none drop-shadow-sm">
              {pk(stats.totalAmount)}
            </p>

            {/* Subtotal & GST breakdown */}
            <div className="flex flex-wrap items-center gap-4 mt-3 mb-7">
              <div className="flex items-center gap-2">
                <span className="text-xs text-blue-300/60 font-medium">
                  Subtotal
                </span>
                <span className="text-sm font-bold text-blue-100">
                  {pk(stats.subTotal)}
                </span>
              </div>
              <span className="w-px h-4 bg-white/10" />
              <div className="flex items-center gap-2">
                <span className="text-xs text-blue-300/60 font-medium">
                  GST
                </span>
                <span className="text-sm font-bold text-blue-100">
                  {pk(stats.totalGST)}
                </span>
              </div>
            </div>

            {/* Stat chips */}
            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: FileText, label: "Orders", val: stats.count },
                { icon: Users, label: "Clients", val: stats.uniqueClients },
                {
                  icon: TrendingUp,
                  label: "Avg. PO",
                  val:
                    stats.count > 0 ? pk(stats.totalAmount / stats.count) : "—",
                },
              ].map(({ icon: Icon, label, val }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 border border-white/10 hover:border-white/20"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <Icon className="w-3.5 h-3.5 text-blue-200/60" />
                  <span className="text-xs text-blue-200/60">{label}</span>
                  <span className="text-sm font-bold text-white">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Status breakdown */}
          <div className="lg:w-[22rem] px-8 lg:px-10 pb-8 lg:pt-6">
            <p className="text-[10px] font-bold text-blue-200/50 uppercase tracking-[0.2em] mb-5">
              Status Breakdown
            </p>

            {stats.count === 0 ? (
              <p className="text-sm text-blue-300/50 italic">
                No orders for this period
              </p>
            ) : (
              <div className="space-y-4">
                {[
                  { key: "APPROVED", n: stats.approved },
                  { key: "COMPLETED", n: stats.completed },
                  { key: "PENDING", n: stats.pending },
                  { key: "REJECTED", n: stats.rejected },
                ].map(({ key, n }) => {
                  const cfg = getStatusConfig(key);
                  const pct = stats.count > 0 ? (n / stats.count) * 100 : 0;
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-sm ${cfg.bar}`} />
                          <span className="text-xs text-blue-100/70">
                            {cfg.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] text-blue-200/40">
                            {pct.toFixed(0)}%
                          </span>
                          <span className="text-xs font-bold text-white w-5 text-right">
                            {n}
                          </span>
                        </div>
                      </div>
                      <div
                        className="h-1.5 rounded-full overflow-hidden"
                        style={{ background: "rgba(255,255,255,0.08)" }}
                      >
                        <div
                          className={`h-full ${cfg.bar} rounded-full transition-all duration-700`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ── Bottom strip: all-time context ── */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          {[
            { label: "All-time Orders", val: allOrders.length },
            { label: "All-time Value", val: pk(allStats.totalAmount) },
            { label: "Filtered Orders", val: filteredOrders.length },
            { label: "All Clients", val: allStats.uniqueClients },
          ].map(({ label, val }) => (
            <div
              key={label}
              className="px-6 py-4 transition-colors hover:bg-white/5"
            >
              <p className="text-[9px] font-bold text-blue-200/40 uppercase tracking-[0.16em] mb-1">
                {label}
              </p>
              <p className="text-sm font-bold text-blue-100/80">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PO Card ──────────────────────────────────────────────────────────────────

function POCard({ po, index }: { po: PurchaseOrder; index: number }) {
  const cfg = getStatusConfig(po.status);
  const gstAmt = (po.subTotal * po.gst) / 100;

  return (
    <div
      className="group relative bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 overflow-hidden"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Top status stripe */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${cfg.bar}`} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <p className="font-bold text-blue-900 text-sm leading-tight">
              {po.poNumber}
            </p>
            <p className="text-xs text-blue-400/70 mt-0.5 truncate">
              {po.client.clientName}
            </p>
          </div>
          <span
            className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${cfg.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {cfg.label}
          </span>
        </div>

        <p className="text-[1.6rem] font-bold text-blue-950 tracking-tight leading-none mb-4">
          {pk(po.grandTotal)}
        </p>

        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-3.5 border-t border-blue-50 text-xs">
          <div className="text-blue-400/70">
            Subtotal{" "}
            <span className="block text-blue-800 font-semibold">
              {pk(po.subTotal)}
            </span>
          </div>
          <div className="text-blue-400/70">
            GST {po.gst}%{" "}
            <span className="block text-blue-800 font-semibold">
              {pk(gstAmt)}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end">
          <span className="text-[11px] text-blue-400/60 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-lg">
            {timeAgo(po.poDate)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Filters ──────────────────────────────────────────────────────────────────

function FiltersBar({
  purchaseOrders,
  selectedYear,
  setSelectedYear,
  selectedMonth,
  setSelectedMonth,
  selectedStatus,
  setSelectedStatus,
}: {
  purchaseOrders: PurchaseOrder[];
  selectedYear: string;
  setSelectedYear: (y: string) => void;
  selectedMonth: string;
  setSelectedMonth: (m: string) => void;
  selectedStatus: string;
  setSelectedStatus: (s: string) => void;
}) {
  const years = useMemo(() => {
    const s = new Set<number>();
    purchaseOrders.forEach((po) => s.add(new Date(po.poDate).getFullYear()));
    const cur = new Date().getFullYear();
    for (let i = 0; i < 3; i++) s.add(cur + i);
    return Array.from(s).sort((a, b) => b - a);
  }, [purchaseOrders]);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const hasFilters = selectedYear || selectedMonth || selectedStatus;

  const sel =
    "appearance-none bg-blue-50 hover:bg-blue-100/70 border border-blue-200/60 text-blue-800 text-sm rounded-xl px-3.5 py-2 pr-9 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-400 uppercase tracking-[0.18em] mr-1">
        <Filter className="w-3 h-3" /> Filter
      </div>

      <div className="relative">
        <select
          value={selectedYear}
          onChange={(e) => {
            setSelectedYear(e.target.value);
            setSelectedMonth("");
          }}
          className={sel}
        >
          <option value="">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-blue-400 pointer-events-none" />
      </div>

      <div className="relative">
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className={sel}
          disabled={!selectedYear}
        >
          <option value="">All Months</option>
          {months.map((m, i) => (
            <option key={i + 1} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-blue-400 pointer-events-none" />
      </div>

      <div className="relative">
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className={sel}
        >
          <option value="">All Statuses</option>
          {["PENDING", "APPROVED", "COMPLETED", "REJECTED"].map((s) => (
            <option key={s} value={s}>
              {s.charAt(0) + s.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-blue-400 pointer-events-none" />
      </div>

      {hasFilters && (
        <button
          onClick={() => {
            setSelectedYear("");
            setSelectedMonth("");
            setSelectedStatus("");
          }}
          className="flex items-center gap-1.5 text-xs text-rose-500 hover:text-rose-700 px-3 py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200/60 rounded-xl transition-all font-medium"
        >
          <RefreshCw className="w-3 h-3" /> Reset
        </button>
      )}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-sm py-24 text-center">
      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-blue-100">
        <FileText className="w-7 h-7 text-blue-300" />
      </div>
      <p className="text-blue-900 font-semibold">No purchase orders found</p>
      <p className="text-sm text-blue-400 mt-1.5">
        {hasFilters
          ? "Try adjusting your filters"
          : "Create your first purchase order to get started"}
      </p>
      <Link
        href="/dashboard/purchase-orders/create"
        className="inline-flex items-center gap-2 mt-5 bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
      >
        <Plus className="w-4 h-4" /> New Order
      </Link>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function PurchaseOrdersPage() {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const filteredOrders = useMemo(
    () =>
      purchaseOrders.filter((po) => {
        const d = new Date(po.poDate);
        return (
          (!selectedYear || d.getFullYear() === parseInt(selectedYear)) &&
          (!selectedMonth || d.getMonth() + 1 === parseInt(selectedMonth)) &&
          (!selectedStatus || po.status === selectedStatus)
        );
      }),
    [purchaseOrders, selectedYear, selectedMonth, selectedStatus],
  );

  const recentOrders = useMemo(
    () =>
      [...filteredOrders]
        .sort(
          (a, b) => new Date(b.poDate).getTime() - new Date(a.poDate).getTime(),
        )
        .slice(0, 9),
    [filteredOrders],
  );

  const analytics = useMemo(
    () => computeAnalytics(filteredOrders),
    [filteredOrders],
  );
  const hasFilters = !!(selectedYear || selectedMonth || selectedStatus);

  const handleDeletePO = async (id: string) => {
    try {
      const res = await fetch(`/api/purchase-orders/${id}`, {
        method: "DELETE",
      });
      if (res.ok)
        setPurchaseOrders((prev) => prev.filter((po) => po.id !== id));
    } catch {
      /* ignore */
    }
  };

  const handleUpdatePO = (po: PurchaseOrder) => console.log("Edit PO:", po.id);

  useEffect(() => {
    (async () => {
      try {
        setIsLoadingData(true);
        const [, poRes] = await Promise.all([
          fetch("/api/clients", { cache: "no-store" }),
          fetch("/api/purchase-orders"),
        ]);
        if (poRes.ok) setPurchaseOrders(await poRes.json());
        else setError("Failed to fetch purchase orders");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data");
      } finally {
        setIsLoadingData(false);
      }
    })();
  }, []);

  // ── Loading ──
  if (isLoadingData)
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#eff6ff" }}
      >
        <div className="text-center space-y-4">
          <div className="relative mx-auto w-11 h-11">
            <div className="absolute inset-0 rounded-full border-[3px] border-blue-100" />
            <div className="absolute inset-0 rounded-full border-[3px] border-blue-600 border-t-transparent animate-spin" />
          </div>
          <p className="text-sm text-blue-400 font-medium">Loading…</p>
        </div>
      </div>
    );

  // ── Error ──
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-400 mx-auto" />
          <p className="text-blue-900 font-medium">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2 bg-blue-600 text-white text-sm rounded-xl hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );

  const tabs: { id: TabType; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "recent", label: "Recent", count: recentOrders.length },
    { id: "all", label: "All Orders", count: filteredOrders.length },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
        {/* ── Page Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mb-1">
              Procurement
            </p>
            <h1 className="text-[1.8rem] font-bold text-blue-950 tracking-tight leading-none">
              Purchase Orders
            </h1>
          </div>
          <Link
            href="/dashboard/purchase-orders/create"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md shadow-blue-300/40 transition-all hover:-translate-y-px hover:shadow-lg hover:shadow-blue-300/50 active:translate-y-0"
          >
            <Plus className="w-4 h-4" />
            New Purchase Order
          </Link>
        </div>

        {/* ── Hero ── */}
        <HeroPanel allOrders={purchaseOrders} filteredOrders={filteredOrders} />

        {/* ── Controls Row ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-white border border-blue-100 shadow-sm rounded-2xl p-1.5 w-fit">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                    : "text-blue-400 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold min-w-[20px] text-center ${
                      activeTab === tab.id
                        ? "bg-white/20 text-white"
                        : "bg-blue-100 text-blue-500"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          <FiltersBar
            purchaseOrders={purchaseOrders}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
          />
        </div>

        {/* ══════ OVERVIEW TAB ══════ */}
        {activeTab === "overview" && (
          <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-7 py-5 border-b border-blue-50">
              <div>
                <h2 className="text-base font-bold text-blue-900">
                  Recent Orders
                </h2>
                <p className="text-xs text-blue-400 mt-0.5">
                  Last {Math.min(recentOrders.length, 6)} by date
                </p>
              </div>
              <button
                onClick={() => setActiveTab("recent")}
                className="flex items-center gap-1.5 text-xs font-semibold text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 px-3 py-1.5 rounded-xl transition-all"
              >
                View all <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {recentOrders.slice(0, 6).length > 0 ? (
                recentOrders
                  .slice(0, 6)
                  .map((po, i) => <POCard key={po.id} po={po} index={i} />)
              ) : (
                <div className="col-span-3 py-20 text-center">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl border border-blue-100 flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-6 h-6 text-blue-300" />
                  </div>
                  <p className="text-sm font-medium text-blue-400">
                    No orders to display
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════ RECENT TAB ══════ */}
        {activeTab === "recent" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-blue-400">
                <span className="font-bold text-blue-800">
                  {recentOrders.length}
                </span>{" "}
                most recent
              </p>
              <div className="flex items-center gap-0.5 bg-white border border-blue-100 rounded-xl p-1 shadow-sm">
                {(["grid", "list"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setViewMode(m)}
                    className={`p-1.5 rounded-lg transition-all ${viewMode === m ? "bg-blue-600 text-white" : "text-blue-300 hover:text-blue-600"}`}
                  >
                    {m === "grid" ? (
                      <LayoutGrid className="w-4 h-4" />
                    ) : (
                      <List className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {recentOrders.length === 0 ? (
              <EmptyState hasFilters={hasFilters} />
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {recentOrders.map((po, i) => (
                  <POCard key={po.id} po={po} index={i} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-blue-50 bg-blue-50/50">
                      {["PO Number", "Client", "Date", "Amount", "Status"].map(
                        (h) => (
                          <th
                            key={h}
                            className={`px-5 py-3.5 text-[10px] font-bold text-blue-400 uppercase tracking-[0.12em] ${h === "Amount" ? "text-right" : "text-left"}`}
                          >
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50">
                    {recentOrders.map((po) => {
                      const cfg = getStatusConfig(po.status);
                      return (
                        <tr
                          key={po.id}
                          className="hover:bg-blue-50/40 transition-colors"
                        >
                          <td className="px-5 py-4 font-bold text-blue-900">
                            {po.poNumber}
                          </td>
                          <td className="px-5 py-4 text-blue-600/70">
                            {po.client.clientName}
                          </td>
                          <td className="px-5 py-4 text-blue-400 text-xs font-medium">
                            {timeAgo(po.poDate)}
                          </td>
                          <td className="px-5 py-4 text-right font-bold text-blue-900">
                            {pk(po.grandTotal)}
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${cfg.badge}`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}
                              />
                              {cfg.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ══════ ALL ORDERS TAB ══════ */}
        {activeTab === "all" && (
          <div className="space-y-4">
            {/* Summary strip */}
            <div className="flex flex-wrap items-center gap-0 bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden divide-x divide-blue-50">
              {[
                { label: "Orders", val: filteredOrders.length },
                { label: "Total Value", val: pk(analytics.totalAmount) },
                { label: "Total GST", val: pk(analytics.totalGST) },
                { label: "Avg. PO", val: pk(analytics.avg) },
                { label: "Clients", val: analytics.uniqueClients },
              ].map(({ label, val }) => (
                <div
                  key={label}
                  className="px-5 py-3.5 text-sm flex-1 min-w-fit"
                >
                  <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-0.5">
                    {label}
                  </p>
                  <p className="font-bold text-blue-900">{val}</p>
                </div>
              ))}
            </div>

            {filteredOrders.length === 0 ? (
              <EmptyState hasFilters={hasFilters} />
            ) : (
              <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden">
                <POTable
                  purchaseOrders={filteredOrders}
                  onDeleted={handleDeletePO}
                  onUpdated={handleUpdatePO}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
