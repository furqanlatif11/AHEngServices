import { Edit, Eye, FilePlus2, Trash2, Truck } from "lucide-react";
import Link from "next/link";
import { DeliveryChallan, dispatchMethodLabels } from "@/types";
import {
  DashboardState,
} from "../../components/common/DashboardPrimitives";

interface DeliveryTableProps {
  challans: DeliveryChallan[];
  onView: (challan: DeliveryChallan) => void;
  onEdit: (challan: DeliveryChallan) => void;
  onDelete: (id: string) => void;
  searchTerm: string;
  statusFilter: string;
  dateFilter: string;
}

const actionClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-brand/30 hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";

export default function DeliveryTable({
  challans,
  onView,
  onEdit,
  onDelete,
  searchTerm,
  statusFilter,
  dateFilter,
}: DeliveryTableProps) {
  if (challans.length === 0) {
    const hasFilters =
      searchTerm.trim() !== "" ||
      statusFilter !== "all" ||
      dateFilter !== "all";
    return (
      <DashboardState
        icon={Truck}
        title={hasFilters ? "No matching delivery challans" : "No delivery challans yet"}
        description={
          hasFilters
            ? "Try changing the search term or filters."
            : "Create a delivery challan to start tracking dispatches."
        }
        action={
          !hasFilters ? (
            <Link
              href="/dashboard/delivery-challans/create"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand/90"
            >
              <FilePlus2 className="h-4 w-4" />
              New delivery challan
            </Link>
          ) : undefined
        }
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[760px] w-full text-left">
        <thead className="border-b border-line bg-canvas">
          <tr>
            {["Challan", "Client", "Reference", "Items", "Delivery", "Actions"].map(
              (heading) => (
                <th
                  key={heading}
                  className={`px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted ${
                    heading === "Actions" ? "text-right" : ""
                  }`}
                  scope="col"
                >
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {challans.map((challan) => (
            <tr
              key={challan.id}
              className="transition-colors hover:bg-canvas/70"
            >
              <td className="px-5 py-4">
                <p className="font-semibold text-text">{challan.challanNumber}</p>
                <p className="mt-1 text-xs text-muted">
                  {new Date(challan.challanDate).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
                <span className="mt-2 inline-flex rounded-full border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-muted">
                  {(challan.status || "PENDING").replaceAll("_", " ")}
                </span>
              </td>
              <td className="px-5 py-4">
                <p className="font-medium text-text">{challan.clientName}</p>
                {challan.clientContact && (
                  <p className="mt-1 text-xs text-muted">{challan.clientContact}</p>
                )}
              </td>
              <td className="px-5 py-4">
                {challan.purchaseOrder?.poNumber ? (
                  <span className="inline-flex rounded-md bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand">
                    PO {challan.purchaseOrder.poNumber}
                  </span>
                ) : (
                  <span className="text-sm text-muted">Direct delivery</span>
                )}
              </td>
              <td className="px-5 py-4">
                <p className="font-medium tabular-nums text-text">
                  {challan.totalQuantity ?? 0}
                  <span className="ml-1 text-xs font-normal text-muted">
                    units
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted">
                  {challan.items?.length ?? 0} line items
                </p>
              </td>
              <td className="px-5 py-4">
                <p className="text-sm font-medium text-text">
                  {dispatchMethodLabels[challan.dispatchMethod] ??
                    challan.dispatchMethod ??
                    "Not specified"}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {challan.deliveryDate
                    ? new Date(challan.deliveryDate).toLocaleDateString(
                        "en-GB",
                        { day: "2-digit", month: "short", year: "numeric" },
                      )
                    : "Date not scheduled"}
                </p>
              </td>
              <td className="px-5 py-4">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onView(challan)}
                    className={actionClass}
                    title="View delivery challan"
                    aria-label={`View ${challan.challanNumber}`}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(challan)}
                    className={actionClass}
                    title="Edit delivery challan"
                    aria-label={`Edit ${challan.challanNumber}`}
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(challan.id)}
                    className={`${actionClass} hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700`}
                    title="Delete delivery challan"
                    aria-label={`Delete ${challan.challanNumber}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
