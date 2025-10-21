import { useState } from "react";
import {
  Calendar,
  Eye,
  EyeOff,
  Copy,
  CheckCircle,
  Clock,
  XCircle,
  Dot,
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
    approved: { icon: CheckCircle, bg: "bg-green-50", text: "text-green-700" },
    pending: { icon: Clock, bg: "bg-amber-50", text: "text-amber-700" },
    rejected: { icon: XCircle, bg: "bg-red-50", text: "text-red-700" },
  };

  const currentStatus =
    statusConfig[status?.toLowerCase() as keyof typeof statusConfig] ||
    statusConfig.pending;
  const StatusIcon = currentStatus.icon;

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-100">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="flex-shrink-0">
          <span className="text-sm text-primaryBlue font-bold  p-1 rounded truncate flex ">
          Quote To  <Dot className="text-primaryBlue" /> {quoteTo}
          </span>
          <p className="text-base font-bold text-gray-900">#{quoteNo}</p>
          <hr />
          <div className="hidden sm:flex items-center gap-2">
            {priceHidden ? (
              <span className="text-sm font-semibold text-gray-400">
                ••••••
              </span>
            ) : (
              <span className="text-base font-bold text-gray-900">
                <span className="text-xs">PKR</span>{" "}
                {grandTotal.toLocaleString()}
              </span>
            )}
            <button
              onClick={() => setPriceHidden(!priceHidden)}
              className="p-1 hover:bg-gray-200 rounded"
            >
              {priceHidden ? (
                <Eye size={14} className="text-gray-400" />
              ) : (
                <EyeOff size={14} className="text-gray-400" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="hidden md:flex items-center gap-1.5 text-xs text-gray-500">
          <Calendar size={12} />
          <span>
            {new Date(createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>

        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${currentStatus.bg}`}
        >
          <StatusIcon size={14} className={currentStatus.text} />
          <span
            className={`text-xs font-semibold ${currentStatus.text} capitalize`}
          >
            {status || "Pending"}
          </span>
        </div>

        <button
          onClick={handleCopy}
          className="p-1.5 hover:bg-gray-200 rounded transition-colors"
        >
          {copied ? (
            <CheckCircle size={16} className="text-green-600" />
          ) : (
            <Copy size={16} className="text-gray-400" />
          )}
        </button>
      </div>
    </div>
  );
}
