"use client";

import { CalendarDays, FileText, Package, UserRound } from "lucide-react";
import type { Quotation } from "@/types/quotation";
import Modal from "./modal";

interface ViewQuotationModalProps {
  quotation: Quotation;
  onClose: () => void;
}

const money = (amount: number | undefined) =>
  `PKR ${(amount ?? 0).toLocaleString("en-PK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function ViewQuotationModal({
  quotation,
  onClose,
}: ViewQuotationModalProps) {
  return (
    <Modal title={`Quotation ${quotation.quoteNo}`} onClose={onClose}>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-canvas p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-brand-soft p-3 text-brand">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Sales quotation
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-text">
                {quotation.quoteNo}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Issued{" "}
                {new Date(quotation.quoteDate).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold capitalize text-text">
            <span className="mr-2 h-2 w-2 rounded-full bg-brand" />
            {quotation.status}
          </span>
        </div>

        <section>
          <h4 className="mb-3 text-sm font-semibold text-text">
            Customer and terms
          </h4>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <InfoCard
              icon={UserRound}
              label="Customer"
              value={quotation.quoteTo || "—"}
            />
            <InfoCard
              icon={CalendarDays}
              label="Valid for"
              value={
                quotation.validityDays
                  ? `${quotation.validityDays} days`
                  : "Not specified"
              }
            />
            <InfoCard
              icon={Package}
              label="Delivery"
              value={quotation.deliveryDays || "Not specified"}
            />
            <InfoCard
              icon={FileText}
              label="Discount"
              value={`${quotation.discountPercent ?? 0}%`}
            />
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-semibold text-text">Line items</h4>
            <span className="rounded-full bg-canvas px-2.5 py-1 text-xs font-medium text-muted">
              {quotation.items.length}{" "}
              {quotation.items.length === 1 ? "item" : "items"}
            </span>
          </div>
          <div className="overflow-hidden rounded-xl border border-line">
            <div className="max-h-[340px] overflow-auto">
              <table className="min-w-[680px] w-full text-sm">
                <thead className="sticky top-0 z-10 border-b border-line bg-canvas">
                  <tr>
                    {["#", "Description", "Qty", "Unit", "Unit price", "Amount"].map(
                      (heading, index) => (
                        <th
                          key={heading}
                          scope="col"
                          className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted ${
                            index >= 4 ? "text-right" : ""
                          } ${index === 2 || index === 3 ? "text-center" : ""}`}
                        >
                          {heading}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {quotation.items.map((item, index) => (
                    <tr key={item.id} className="hover:bg-canvas/70">
                      <td className="px-4 py-3.5 text-muted">{index + 1}</td>
                      <td className="max-w-sm px-4 py-3.5">
                        <p className="font-medium text-text">{item.name}</p>
                        {item.description && (
                          <p className="mt-1 text-xs leading-5 text-muted">
                            {item.description}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-center tabular-nums text-text">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-3.5 text-center text-muted">
                        {item.unit}
                      </td>
                      <td className="px-4 py-3.5 text-right tabular-nums text-text">
                        {money(item.unitPrice)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-medium tabular-nums text-text">
                        {money(item.totalPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {quotation.message && (
          <section className="rounded-xl border border-line bg-canvas p-4">
            <h4 className="text-sm font-semibold text-text">Notes</h4>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted">
              {quotation.message}
            </p>
          </section>
        )}

        <div className="flex justify-end">
          <div className="w-full rounded-xl border border-line bg-canvas p-5 sm:max-w-sm">
            <div className="flex items-center justify-between py-1.5 text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="font-medium tabular-nums text-text">
                {money(quotation.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 text-sm">
              <span className="text-muted">
                Discount ({quotation.discountPercent ?? 0}%)
              </span>
              <span className="font-medium tabular-nums text-text">
                − {money(quotation.discountAmount)}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
              <span className="font-semibold text-text">Grand total</span>
              <span className="text-lg font-semibold tabular-nums text-brand">
                {money(quotation.grandTotal)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-line pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-text transition hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof FileText;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center gap-2 text-muted">
        <Icon className="h-4 w-4" aria-hidden="true" />
        <p className="text-xs font-medium">{label}</p>
      </div>
      <p className="mt-2 truncate text-sm font-semibold text-text">{value}</p>
    </div>
  );
}
