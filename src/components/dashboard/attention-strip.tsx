"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, X } from "lucide-react";

interface PendingItem {
  quoteNo: string;
  client: string;
  ageDays: number;
}

interface AttentionData {
  pendingQuotes: { count: number; oldest: PendingItem[] };
}

// No pending filter exists on the quotations pages, so this links to the plain list
const QUOTATIONS_HREF = "/dashboard/quotations/all-quotations";

export function AttentionStrip() {
  const [dismissed, setDismissed] = useState(false);
  const { data } = useQuery({
    queryKey: ["analytics", "attention"],
    queryFn: async ({ signal }): Promise<AttentionData> => {
      const res = await fetch("/api/analytics/attention", { signal });
      if (!res.ok) throw new Error("Failed to load attention items");
      return res.json();
    },
  });

  if (dismissed) return null;

  if (!data) {
    return (
      <div
        className="h-[72px] animate-pulse rounded-xl border border-line bg-surface"
        aria-busy="true"
      />
    );
  }

  const dismiss = (
    <button
      type="button"
      onClick={() => setDismissed(true)}
      aria-label="Dismiss"
      title="Dismiss"
      className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-black/5 hover:text-text"
    >
      <X size={14} />
    </button>
  );

  const { count, oldest } = data.pendingQuotes;

  if (count === 0) {
    return (
      <div
        role="status"
        className="flex items-center justify-between gap-3 rounded-xl border border-success/20 bg-success-soft px-4 py-3"
      >
        <p className="flex items-center gap-2 text-sm font-medium text-success">
          <CheckCircle2 size={18} />
          All caught up. No quotations need follow-up.
        </p>
        {dismiss}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        <div className="card flex items-start gap-3 border-l-[3px] border-l-warning p-4">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-warning-soft">
            <AlertTriangle size={18} className="text-warning" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-text">
              <span className="num font-semibold">{count}</span>{" "}
              {count === 1 ? "quotation" : "quotations"} pending for 3+ days
            </p>
            <ul className="mt-1 space-y-0.5">
              {oldest.map((q) => (
                <li
                  key={q.quoteNo}
                  className="flex items-center justify-between gap-2 text-xs text-muted"
                >
                  <span className="truncate" title={q.client}>
                    <span className="num">#{q.quoteNo}</span> · {q.client}
                  </span>
                  <span className="num flex-shrink-0">{q.ageDays}d</span>
                </li>
              ))}
            </ul>
            <Link
              href={QUOTATIONS_HREF}
              className="group mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-brand hover:text-brand/80"
            >
              Review
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
      {dismiss}
    </div>
  );
}
