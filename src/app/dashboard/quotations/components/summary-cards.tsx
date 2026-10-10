"use client";

import Link from "next/link";
import { ArrowUpRight, ClipboardList, FilePlus2, FileText } from "lucide-react";
import type { Quotation } from "@/types/quotation";

interface QuotationSummaryCardsProps {
  quotations: Quotation[];
}

export default function QuotationSummaryCards({
  quotations,
}: QuotationSummaryCardsProps) {
  const totalValue = quotations.reduce(
    (total, quotation) => total + (quotation.grandTotal || 0),
    0,
  );
  const cards = [
    {
      title: "Quotations",
      value: quotations.length.toLocaleString(),
      detail: "In the selected period",
      icon: FileText,
      tone: "bg-brand-soft text-brand",
    },
    {
      title: "Total quoted value",
      value: `PKR ${totalValue.toLocaleString()}`,
      detail: "Combined quotation value",
      icon: ClipboardList,
      tone: "bg-success/10 text-success",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map(({ title, value, detail, icon: Icon, tone }) => (
        <section
          key={title}
          className="rounded-2xl border border-line bg-surface p-5 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted">{title}</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-text">
                {value}
              </p>
              <p className="mt-1 text-xs text-muted">{detail}</p>
            </div>
            <span className={`rounded-xl p-3 ${tone}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
        </section>
      ))}
      <Link
        href="/dashboard/quotations/all-quotations"
        className="group flex items-center justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm transition hover:border-brand/40 hover:shadow-md"
      >
        <div className="flex items-center gap-4">
          <span className="rounded-xl bg-canvas p-3 text-text">
            <FilePlus2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-text">Manage quotations</p>
            <p className="mt-1 text-xs text-muted">Review and update records</p>
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:text-brand" />
      </Link>
    </div>
  );
}
