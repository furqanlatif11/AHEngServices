import { useState } from "react";
import {
  Calendar,
  Eye,
  EyeOff,
  Copy,
  CheckCircle,
} from "lucide-react";

interface QuotationCardProps {
  quoteNo: string;
  quoteTo: string;
  grandTotal: number;
  status: string;
  createdAt: string;
}

export function QuotationCard({
  quoteNo,
  quoteTo,
  grandTotal,
  status,
  createdAt,
}: QuotationCardProps) {
  const [priceHidden, setPriceHidden] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(quoteNo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusConfig = {
    approved: {
      dot: "bg-success",
      pill: "bg-success-soft text-success",
      border: "border-l-success",
    },
    pending: {
      dot: "bg-warning",
      pill: "bg-warning-soft text-warning",
      border: "border-l-warning",
    },
    rejected: {
      dot: "bg-red-600",
      pill: "bg-red-50 text-red-700",
      border: "border-l-red-600",
    },
  };

  const currentStatus =
    statusConfig[status?.toLowerCase() as keyof typeof statusConfig] ||
    statusConfig.pending;

  const actionBtn =
    "flex h-8 w-8 items-center justify-center rounded-lg text-muted opacity-0 transition hover:bg-line hover:text-text focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100";

  return (
    <div
      className={`group grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 rounded-lg border-l-2 px-4 py-3.5 transition-colors hover:bg-canvas sm:grid-cols-[minmax(0,1fr)_130px_auto_72px] md:grid-cols-[minmax(0,1fr)_72px_130px_auto_72px] ${currentStatus.border}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`h-2 w-2 flex-shrink-0 rounded-full ${currentStatus.dot}`}
        />
        <div className="min-w-0">
          <p className="num text-[13px] text-muted">#{quoteNo}</p>
          <p
            className="truncate text-sm font-medium text-text"
            title={quoteTo}
          >
            <span className="sr-only">Quote To: </span>
            {quoteTo}
          </p>
        </div>
      </div>

      <div className="hidden items-center gap-1.5 text-xs text-muted md:flex">
        <Calendar size={12} />
        <span>
          {new Date(createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>

      <div className="hidden text-right sm:block">
        {priceHidden ? (
          <span className="num text-[15px] font-semibold text-muted">
            ••••••
          </span>
        ) : (
          <span className="num text-[15px] font-semibold text-text">
            <span className="mr-1 text-[11px] font-normal text-muted">PKR</span>
            {grandTotal.toLocaleString()}
          </span>
        )}
      </div>

      <div
        className={`inline-flex items-center gap-1.5 justify-self-start rounded-full px-2.5 py-1 ${currentStatus.pill}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${currentStatus.dot}`} />
        <span className="text-xs font-medium capitalize">
          {status || "Pending"}
        </span>
      </div>

      <div className="flex items-center justify-end gap-1">
        <button
          onClick={() => setPriceHidden(!priceHidden)}
          title="Toggle amount visibility"
          className={`hidden sm:flex ${actionBtn}`}
        >
          {priceHidden ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>
        <button
          onClick={handleCopy}
          title="Copy quote"
          className={`${actionBtn} ${copied ? "opacity-100" : ""}`}
        >
          {copied ? (
            <CheckCircle size={16} className="text-success" />
          ) : (
            <Copy size={16} />
          )}
        </button>
      </div>
    </div>
  );
}