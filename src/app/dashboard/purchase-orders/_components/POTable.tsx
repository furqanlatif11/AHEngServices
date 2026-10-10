"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Eye,
  FileText,
  Hash,
  User,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Trash2,
  Pencil,
  X,
  Image,
  Download,
  Calendar,
  Mail,
  Phone,
  Plus,
  Loader2,
  CreditCard,
  DollarSign,
} from "lucide-react";
import { pk } from "@/app/lib/currency";
import toast from "react-hot-toast";
import { PurchaseOrderStatus } from "@prisma/client";
// Enhanced types based on your schema
type Client = {
  id: string;
  clientName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
};

type Quotation = {
  id: string;
  quoteNo: string;
  grandTotal?: number;
  createdAt: string;
};

type Attachment = {
  id: string;
  url: string;
  name?: string;
  type?: string;
};

// Payment types from schema
type PaymentTerm =
  | "FULL_ADVANCE"
  | "HALF_ADVANCE"
  | "AFTER_DELIVERY"
  | "CUSTOM";
type PaymentMode = "ONLINE" | "CHEQUE" | "CASH";

type Payment = {
  id: string;
  paymentDate: string;
  paymentTerm: PaymentTerm;
  mode: PaymentMode;
  referenceNumber?: string;
  amount: number;
};

type PurchaseOrder = {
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
  payments?: Payment[];
  description?: string;
  deliveryDate?: string;
  createdAt: string;
};

// Helper functions
function getStatusStyle(status: string) {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "APPROVED":
      return "bg-green-100 text-green-800 border-green-200";
    case "COMPLETED":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "REJECTED":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "PENDING":
      return <Clock className="w-4 h-4" />;
    case "APPROVED":
    case "COMPLETED":
      return <CheckCircle className="w-4 h-4" />;
    case "REJECTED":
      return <XCircle className="w-4 h-4" />;
    default:
      return <AlertCircle className="w-4 h-4" />;
  }
}

function getPaymentTermLabel(term: PaymentTerm): string {
  switch (term) {
    case "FULL_ADVANCE":
      return "100% Advance";
    case "HALF_ADVANCE":
      return "50% Advance";
    case "AFTER_DELIVERY":
      return "After Delivery";
    case "CUSTOM":
      return "Custom Terms";
    default:
      return term;
  }
}

function getPaymentModeLabel(mode: PaymentMode): string {
  switch (mode) {
    case "ONLINE":
      return "Online";
    case "CHEQUE":
      return "Cheque";
    case "CASH":
      return "Cash";
    default:
      return mode;
  }
}

function getPaymentModeIcon(mode: PaymentMode) {
  switch (mode) {
    case "ONLINE":
      return <CreditCard className="w-4 h-4" />;
    case "CHEQUE":
      return <FileText className="w-4 h-4" />;
    case "CASH":
      return <DollarSign className="w-4 h-4" />;
    default:
      return <CreditCard className="w-4 h-4" />;
  }
}

function formatDateForInput(dateString: string | undefined): string {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    return date.toISOString().split("T")[0];
  } catch {
    return "";
  }
}

// Calculate payment summary
function calculatePaymentSummary(payments: Payment[] = []) {
  const totalReceived = payments.reduce(
    (sum, payment) => sum + payment.amount,
    0
  );
  const primaryMode = payments.length > 0 ? payments[0].mode : null;
  return { totalReceived, primaryMode, count: payments.length };
}

// Modal Components
function Modal({
  isOpen,
  onClose,
  children,
  title,
  size = "md",
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/45 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex min-h-full items-center justify-center text-center sm:p-0">
        <div
          className="fixed inset-0"
          aria-hidden="true"
          onClick={onClose}
        />

        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={`relative inline-block w-full ${sizeClasses[size]} transform overflow-hidden rounded-2xl border border-line bg-surface text-left align-bottom shadow-2xl transition-all sm:my-8 sm:align-middle`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
            <h3 className="text-base font-semibold text-text">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close purchase order dialog"
              className="rounded-lg p-2 text-muted transition hover:bg-canvas hover:text-text"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="max-h-[80vh] overflow-y-auto px-5 py-4 sm:px-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced View PO Modal
function ViewPOModal({
  po,
  isOpen,
  onClose,
}: {
  po: PurchaseOrder | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!po) return null;

  const paymentSummary = calculatePaymentSummary(po.payments);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Purchase Order - ${po.poNumber}`}
      size="lg"
    >
      <div className="space-y-6">
        {/* Header Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PO Number
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {po.poNumber}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PO Date
              </label>
              <div className="flex items-center gap-2 text-gray-900">
                <Calendar className="h-4 w-4 text-gray-500" />
                {new Date(po.poDate).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <span
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium border ${getStatusStyle(
                  po.status
                )}`}
              >
                {getStatusIcon(po.status)}
                {po.status}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client
              </label>
              <div className="space-y-1">
                <p className="font-semibold text-gray-900">
                  {po.client.clientName}
                </p>
                {po.client.contactPerson && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="h-4 w-4" />
                    {po.client.contactPerson}
                  </div>
                )}
                {po.client.email && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="h-4 w-4" />
                    {po.client.email}
                  </div>
                )}
                {po.client.phone && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4" />
                    {po.client.phone}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Financial Details */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold text-gray-900 mb-3">
            Financial Summary.
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Order Amount
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {pk(po.grandTotal)}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Amount Received
              </label>
              <p className="text-lg font-semibold text-green-600">
                {pk(paymentSummary.totalReceived)}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Outstanding
              </label>
              <p className="text-lg font-semibold text-red-600">
                {pk(po.grandTotal - paymentSummary.totalReceived)}
              </p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-200 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>{pk(po.subTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>GST:</span>
              <span>{pk((po.subTotal * po.gst) / 100)}</span>
            </div>
          </div>
        </div>

        {/* Payment Details */}
        {po.payments && po.payments.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Payment History ({po.payments.length})
            </label>
            <div className="space-y-3">
              {po.payments.map((payment) => (
                <div
                  key={payment.id}
                  className="bg-blue-50 rounded-lg p-4 border border-blue-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        {getPaymentModeIcon(payment.mode)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-blue-900">
                            {pk(payment.amount)}
                          </span>
                          <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
                            {getPaymentModeLabel(payment.mode)}
                          </span>
                        </div>
                        <p className="text-sm text-blue-700 mt-1">
                          {getPaymentTermLabel(payment.paymentTerm)}
                        </p>
                        {payment.referenceNumber && (
                          <p className="text-xs text-blue-600 mt-1">
                            Ref: {payment.referenceNumber}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-blue-600">
                        {new Date(payment.paymentDate).toLocaleDateString(
                          "en-GB",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reference Quote */}
        {po.referenceQuote && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reference Quote
            </label>
            <div className="bg-blue-50 rounded-lg p-3 flex items-center gap-3">
              <FileText className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-semibold text-blue-900">
                  {po.referenceQuote.quoteNo}
                </p>
                {po.referenceQuote.grandTotal && (
                  <p className="text-sm text-blue-700">
                    {pk(po.referenceQuote.grandTotal)}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Description */}
        {po.description && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <p className="text-gray-900 bg-gray-50 rounded-lg p-3">
              {po.description}
            </p>
          </div>
        )}

        {/* Delivery Date */}
        {po.deliveryDate && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Date
            </label>
            <div className="flex items-center gap-2 text-gray-900">
              <Calendar className="h-4 w-4 text-gray-500" />
              {new Date(po.deliveryDate).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </div>
          </div>
        )}

        {/* Attachments */}
        {po.attachments && po.attachments.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Attachments ({po.attachments.length})
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {po.attachments.map((attachment) => (
                <AttachmentCard key={attachment.id} attachment={attachment} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

// Enhanced Edit PO Modal
function EditPOModal({
  po,
  isOpen,
  onClose,
  onSave,
}: {
  po: PurchaseOrder | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (po: PurchaseOrder) => void;
}) {
  const [editData, setEditData] = useState<{
    poNumber: string;
    poDate: string;
    status: PurchaseOrderStatus;
    description: string;
    deliveryDate: string;
    subTotal: number;
    gst: number;
    grandTotal: number;
  }>({
    poNumber: "",
    poDate: "",
    status: PurchaseOrderStatus.COMPLETED,
    description: "",
    deliveryDate: "",
    subTotal: 0,
    gst: 0,
    grandTotal: 0,
  });

  const [payments, setPayments] = useState<Payment[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [newAttachment, setNewAttachment] = useState({
    url: "",
    name: "",
    type: "",
  });
  const [showAddAttachment, setShowAddAttachment] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (po && isOpen) {
      const initialData = {
        poNumber: po.poNumber || "",
        poDate: formatDateForInput(po.poDate),
        status: po.status as PurchaseOrderStatus,
        description: po.description || "",
        deliveryDate: formatDateForInput(po.deliveryDate),
        subTotal: po.subTotal || 0,
        gst: po.gst || 0,
        grandTotal: po.grandTotal || 0,
      };

      setEditData(initialData);
      setPayments(po.payments || []);
      setAttachments(po.attachments || []);
      setHasChanges(false);
      setShowAddAttachment(false);
      setNewAttachment({ url: "", name: "", type: "" });
    }
  }, [po, isOpen]);

  const handleDataChange = (
    field: keyof typeof editData,
    value: string | number
  ) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleFinancialChange = (field: "subTotal" | "gst", value: string) => {
    const numValue = parseFloat(value) || 0;
    const newEditData = { ...editData, [field]: numValue };

    if (field === "subTotal" || field === "gst") {
      newEditData.grandTotal = newEditData.subTotal + newEditData.gst;
    }

    setEditData(newEditData);
    setHasChanges(true);
  };

  const addPayment = () => {
    const newPayment: Payment = {
      id: `temp_${Date.now()}`,
      paymentDate: new Date().toISOString(),
      paymentTerm: "FULL_ADVANCE",
      mode: "ONLINE",
      referenceNumber: "",
      amount: 0,
    };
    setPayments((prev) => [...prev, newPayment]);
    setHasChanges(true);
  };

  const updatePayment = <K extends keyof Payment>(
  index: number,
  field: K,
  value: Payment[K]
) => {
  setPayments((prev) =>
    prev.map((payment, i) =>
      i === index ? { ...payment, [field]: value } : payment
    )
  );
  setHasChanges(true);
};

  const removePayment = (index: number) => {
    setPayments((prev) => prev.filter((_, i) => i !== index));
    setHasChanges(true);
  };

  const handleAddAttachment = () => {
    if (newAttachment.url && newAttachment.name) {
      const attachment: Attachment = {
        id: `temp_${Date.now()}`,
        url: newAttachment.url.trim(),
        name: newAttachment.name.trim(),
        type: newAttachment.type.trim() || "application/octet-stream",
      };
      setAttachments((prev) => [...prev, attachment]);
      setNewAttachment({ url: "", name: "", type: "" });
      setShowAddAttachment(false);
      setHasChanges(true);
    } else {
      toast.error("Please provide both URL and name for the attachment");
    }
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id));
    setHasChanges(true);
  };

  const handleSave = async () => {
    if (!hasChanges) {
      toast.success("No changes to save");
      return;
    }

    if (!editData.poNumber?.trim()) {
      toast.error("PO Number is required");
      return;
    }

    if (!editData.poDate) {
      toast.error("PO Date is required");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        poNumber: editData.poNumber.trim(),
        status: editData.status,
        description: editData.description?.trim() || "",
        subTotal: parseFloat(editData.subTotal.toString()) || 0,
        gst: parseFloat(editData.gst.toString()) || 0,
        grandTotal: parseFloat(editData.grandTotal.toString()) || 0,
        poDate: editData.poDate,
        payments: payments.map((payment) => ({
          id: payment.id.startsWith("temp_") ? undefined : payment.id,
          paymentDate: payment.paymentDate,
          paymentTerm: payment.paymentTerm,
          mode: payment.mode,
          referenceNumber: payment.referenceNumber || null,
          amount: parseFloat(payment.amount.toString()) || 0,
        })),
      };

      if (editData.poDate) {
        payload.poDate = editData.poDate;
      }
      

      const res = await fetch(`/api/purchase-orders/${po!.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const responseData = await res.json();

      if (!res.ok) {
        throw new Error(responseData.error || `Server error: ${res.status}`);
      }

      onSave(responseData);
      setHasChanges(false);
      onClose();
      toast.success("Purchase order updated successfully");
    } catch (error) {
      console.error("Error updating PO:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update purchase order"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      if (
        confirm("You have unsaved changes. Are you sure you want to cancel?")
      ) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  if (!po) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCancel}
      title={`Edit Purchase Order - ${po.poNumber}`}
      size="lg"
    >
      <div className="space-y-6">
        {hasChanges && (
          <div className="bg-amber-50 border-l-4 border-amber-400 p-3">
            <p className="text-sm text-amber-700">You have unsaved changes</p>
          </div>
        )}

        {/* Basic Information */}
        <div className="bg-white border rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-4">Basic Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PO Number *
              </label>
              <input
                type="text"
                value={editData.poNumber}
                onChange={(e) => handleDataChange("poNumber", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter PO number"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PO Date *
              </label>
              <input
                type="date"
                value={editData.poDate}
                onChange={(e) => handleDataChange("poDate", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>
        </div>

        {/* Status and Delivery Information */}
        <div className="bg-white border rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-4">Status & Delivery</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status *
              </label>
              <select
                value={editData.status}
                onChange={(e) => handleDataChange("status", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivery Date
              </label>
              <input
                type="date"
                value={editData.deliveryDate}
                onChange={(e) =>
                  handleDataChange("deliveryDate", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white border rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-4">Description</h4>
          <textarea
            value={editData.description}
            onChange={(e) => handleDataChange("description", e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter order description..."
          />
        </div>

        {/* Financial Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-4">Financial Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subtotal (PKR) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={editData.subTotal}
                onChange={(e) =>
                  handleFinancialChange("subTotal", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GST (PKR) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={editData.gst}
                onChange={(e) => handleFinancialChange("gst", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Grand Total (PKR)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={editData.grandTotal}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  readOnly
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <span className="text-xs text-gray-500">Auto-calculated</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 text-right">
            <p className="text-lg font-bold text-blue-600">
              {pk(editData.grandTotal)}
            </p>
          </div>
        </div>

        {/* Payment Management */}
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">
              Payments ({payments.length})
            </h4>
            <button
              onClick={addPayment}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              disabled={loading}
            >
              <Plus className="w-4 h-4" />
              Add Payment
            </button>
          </div>

          {payments.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No payments recorded</p>
          ) : (
            <div className="space-y-4">
              {payments.map((payment, index) => (
                <div
                  key={payment.id}
                  className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h5 className="font-medium text-gray-700">
                      Payment {index + 1}
                    </h5>
                    <button
                      onClick={() => removePayment(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Date
                      </label>
                      <input
                        type="date"
                        value={formatDateForInput(payment.paymentDate)}
                        onChange={(e) =>
                          updatePayment(index, "paymentDate", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount (PKR)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={payment.amount}
                        onChange={(e) =>
                          updatePayment(
                            index,
                            "amount",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Terms
                      </label>
                      <select
                        value={payment.paymentTerm}
                        onChange={(e) =>
                          updatePayment(
                            index,
                            "paymentTerm",
                            e.target.value as PaymentTerm
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="FULL_ADVANCE">100% Advance</option>
                        <option value="HALF_ADVANCE">50% Advance</option>
                        <option value="AFTER_DELIVERY">After Delivery</option>
                        <option value="CUSTOM">Custom Terms</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Mode
                      </label>
                      <select
                        value={payment.mode}
                        onChange={(e) =>
                          updatePayment(
                            index,
                            "mode",
                            e.target.value as PaymentMode
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="ONLINE">Online Transfer</option>
                        <option value="CHEQUE">Cheque</option>
                        <option value="CASH">Cash</option>
                      </select>
                    </div>
                  </div>

                  {payment.mode !== "CASH" && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {payment.mode === "ONLINE"
                          ? "IBFT/TID Number"
                          : "Cheque Number"}
                      </label>
                      <input
                        type="text"
                        value={payment.referenceNumber || ""}
                        onChange={(e) =>
                          updatePayment(
                            index,
                            "referenceNumber",
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder={`Enter ${
                          payment.mode === "ONLINE"
                            ? "transaction reference"
                            : "cheque number"
                        }`}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Attachments Management */}
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">
              Attachments ({attachments.length})
            </h4>
            <button
              onClick={() => setShowAddAttachment(!showAddAttachment)}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              disabled={loading}
            >
              <Plus className="w-4 h-4" />
              Add Attachment
            </button>
          </div>

          {showAddAttachment && (
            <div className="bg-blue-50 rounded-lg p-4 mb-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <input
                    type="url"
                    placeholder="Attachment URL *"
                    value={newAttachment.url}
                    onChange={(e) =>
                      setNewAttachment({
                        ...newAttachment,
                        url: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Attachment Name *"
                    value={newAttachment.name}
                    onChange={(e) =>
                      setNewAttachment({
                        ...newAttachment,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="MIME Type (e.g., image/jpeg, application/pdf)"
                  value={newAttachment.type}
                  onChange={(e) =>
                    setNewAttachment({ ...newAttachment, type: e.target.value })
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  onClick={handleAddAttachment}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  disabled={!newAttachment.url || !newAttachment.name}
                >
                  Add
                </button>
                <button
                  onClick={() => setShowAddAttachment(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {attachments.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {attachments.map((attachment) => (
                <div
                  key={attachment.id}
                  className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-shrink-0">
                    {attachment.type?.startsWith("image/") ? (
                      <Image className="w-5 h-5 text-blue-600" />
                    ) : (
                      <FileText className="w-5 h-5 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {attachment.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {attachment.type}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveAttachment(attachment.id)}
                    className="flex-shrink-0 p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                    title="Remove attachment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">No attachments added</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
          <div className="text-sm text-gray-500">* Required fields</div>
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={
                loading || !hasChanges || !editData.poNumber || !editData.poDate
              }
              className="px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

// Delete Confirmation Modal
function DeleteConfirmModal({
  po,
  isOpen,
  onClose,
  onConfirm,
}: {
  po: PurchaseOrder | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (id: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!po) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/purchase-orders/${po.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to delete");
      }
      onConfirm(po.id);
      onClose();
      toast.success("Purchase order deleted successfully");
    } catch (error) {
      console.error("Error deleting PO:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete purchase order"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!po) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Purchase Order"
      size="sm"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
          <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-red-800">
              Are you sure you want to delete this purchase order?
            </p>
            <p className="text-sm text-red-600 mt-1">
              PO Number: <strong>{po.poNumber}</strong>
            </p>
            <p className="text-sm text-red-600">
              Amount: <strong>{pk(po.grandTotal)}</strong>
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-sm text-yellow-800">
            <strong>Warning:</strong> This action cannot be undone. All
            associated data including attachments and payments will be
            permanently removed.
          </p>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="px-4 py-2 text-white bg-red-600 hover:bg-red-700 disabled:bg-red-400 rounded-lg transition-colors flex items-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

// Attachment Card Component
function AttachmentCard({ attachment }: { attachment: Attachment }) {
  const [showImageModal, setShowImageModal] = useState(false);

  const isImage =
    attachment.type?.startsWith("image/") ||
    attachment.url.match(/\.(jpg|jpeg|png|gif|webp)$/i);

  return (
    <>
      <div className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
        <div className="flex items-center gap-3">
          {isImage ? (
            <button
              onClick={() => setShowImageModal(true)}
              className="flex-shrink-0 p-2 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <Image className="h-4 w-4 text-blue-600" />
            </button>
          ) : (
            <div className="flex-shrink-0 p-2 bg-gray-100 rounded-lg">
              <FileText className="h-4 w-4 text-gray-600" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-900 truncate">
              {attachment.name || "Attachment"}
            </p>
            <p className="text-xs text-gray-500">
              {attachment.type || "Unknown type"}
            </p>
          </div>
          <a
            href={attachment.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
            title="Download"
          >
            <Download className="h-4 w-4" />
          </a>
        </div>
      </div>

      {isImage && showImageModal && (
        <Modal
          isOpen={showImageModal}
          onClose={() => setShowImageModal(false)}
          title={attachment.name || "Image"}
          size="xl"
        >
          <div className="flex justify-center">
            <img
              src={attachment.url}
              alt={attachment.name || "Attachment"}
              className="max-w-full max-h-96 object-contain rounded-lg"
            />
          </div>
        </Modal>
      )}
    </>
  );
}

type Props = {
  purchaseOrders: PurchaseOrder[];
  onDeleted: (id: string) => void;
  onUpdated: (po: PurchaseOrder) => void;
};

export default function POTable({
  purchaseOrders,
  onDeleted,
  onUpdated,
}: Props) {
  const [query, setQuery] = useState("");
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
  const [modals, setModals] = useState({
    view: false,
    edit: false,
    delete: false,
  });

  const filtered = purchaseOrders.filter((po) => {
    const q = query.toLowerCase();
    return (
      po.poNumber.toLowerCase().includes(q) ||
      po.client.clientName.toLowerCase().includes(q) ||
      po.status.toLowerCase().includes(q) ||
      (po.description && po.description.toLowerCase().includes(q))
    );
  });

  const openModal = (type: "view" | "edit" | "delete", po: PurchaseOrder) => {
    setSelectedPO(po);
    setModals({ view: false, edit: false, delete: false, [type]: true });
  };

  const closeModal = (type: "view" | "edit" | "delete") => {
    setModals({ ...modals, [type]: false });
    setTimeout(() => setSelectedPO(null), 150);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-brand-soft p-2 text-brand">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-text">
                All Purchase Orders
              </h2>
              <p className="mt-1 text-sm text-muted">
                Manage and track your purchase orders with payment details
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="Search orders..."
                aria-label="Search purchase orders"
                className="min-h-10 w-full rounded-lg border border-line bg-surface pl-10 pr-4 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15 sm:w-64"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="border-b border-line bg-canvas">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                PO Details
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Client
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Quote Reference
              </th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted">
                Amount Details
              </th>
              <th className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-muted">
                Status
              </th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((po, index) => {
              const paymentSummary = calculatePaymentSummary(po.payments);

              return (
                <tr
                  key={po.id}
                  className={`transition-colors hover:bg-canvas/70 ${
                    index % 2 === 0 ? "bg-surface" : "bg-canvas/40"
                  }`}
                >
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-blue-100 p-2">
                        <Hash className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-800">
                          {po.poNumber}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {new Date(po.poDate).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-slate-100 p-2">
                        <User className="h-4 w-4 text-slate-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-800">
                          {po.client.clientName}
                        </div>
                        {po.client.contactPerson && (
                          <div className="text-xs text-slate-500 mt-1">
                            {po.client.contactPerson}
                          </div>
                        )}
                        {po.client.email && (
                          <div className="text-xs text-slate-400 mt-1">
                            {po.client.email}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    {po.referenceQuote ? (
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-slate-400" />
                        <div>
                          <div className="text-sm font-medium text-slate-800">
                            {po.referenceQuote.quoteNo}
                          </div>
                          {/* {po.referenceQuote.grandTotal && (
                            <div className="text-xs text-slate-500">
                              {pk(po.referenceQuote.grandTotal)}
                            </div>
                          )} */}
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-slate-400 italic">
                        No reference
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-right">
                    <div>
                      <div className="text-lg font-bold text-slate-800 ">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-normal">
                            Total PO Amount:
                          </span>
                          {pk(po.grandTotal)}
                        </div>
                      </div>
                      <div className="text-xs text-slate-500 space-y-1">
                        <div className="flex justify-between items-center">
                          <span>Amount Received:</span>
                          <span
                            className={
                              paymentSummary.totalReceived > 0
                                ? "text-green-600 font-medium"
                                : ""
                            }
                          >
                            {pk(paymentSummary.totalReceived)}
                          </span>
                        </div>
                        {paymentSummary.primaryMode && (
                          <div className="flex justify-between items-center">
                            <span>Mode:</span>
                            <div className="flex items-center gap-1">
                              {getPaymentModeIcon(paymentSummary.primaryMode)}
                              <span className="text-xs">
                                {getPaymentModeLabel(
                                  paymentSummary.primaryMode
                                )}
                              </span>
                              {paymentSummary.count > 1 && (
                                <span className="ml-1 bg-gray-200 text-gray-700 text-xs px-1 rounded">
                                  +{paymentSummary.count - 1}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium border ${getStatusStyle(
                        po.status
                      )}`}
                    >
                      {getStatusIcon(po.status)}
                      {po.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openModal("view", po)}
                        aria-label={`View purchase order ${po.poNumber}`}
                        className="rounded-lg border border-line p-2 text-muted transition hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal("edit", po)}
                        aria-label={`Edit purchase order ${po.poNumber}`}
                        className="rounded-lg border border-line p-2 text-muted transition hover:bg-canvas hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        title="Edit Purchase Order"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal("delete", po)}
                        aria-label={`Delete purchase order ${po.poNumber}`}
                        className="rounded-lg border border-rose-200 p-2 text-rose-700 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                        title="Delete Purchase Order"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {po.attachments && po.attachments.length > 0 && (
                        <button
                          onClick={() => openModal("view", po)}
                          className="flex items-center gap-1 text-slate-400 hover:text-slate-600 p-1 rounded transition-colors"
                          title={`${po.attachments.length} attachments`}
                        >
                          <FileText className="w-4 h-4" />
                          <span className="text-xs">
                            {po.attachments.length}
                          </span>
                        </button>
                      )}
                      {po.payments && po.payments.length > 0 && (
                        <button
                          onClick={() => openModal("view", po)}
                          className="flex items-center gap-1 text-green-500 hover:text-green-600 p-1 rounded transition-colors"
                          title={`${po.payments.length} payments`}
                        >
                          <CreditCard className="w-4 h-4" />
                          <span className="text-xs">{po.payments.length}</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td
                  className="px-6 py-8 text-center text-slate-500"
                  colSpan={6}
                >
                  {query
                    ? `No purchase orders found matching "${query}"`
                    : "No purchase orders found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-line bg-canvas px-5 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        {/* Left: range info */}
        <div className="text-sm text-slate-600">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {filtered.length > 0 ? 1 : 0}
          </span>{" "}
          –{" "}
          <span className="font-semibold text-slate-900">
            {filtered.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-900">
            {purchaseOrders.length}
          </span>{" "}
          results
        </div>

        {/* Right: stats */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex flex-col text-right">
            <span className="text-slate-500">Total Order Value</span>
            <span className="font-semibold text-slate-900">
              {pk(filtered.reduce((sum, po) => sum + po.grandTotal, 0))}
            </span>
          </div>
          <div className="h-6 w-px bg-slate-300" />
          <div className="flex flex-col text-right">
            <span className="text-slate-500">Total Received</span>
            <span className="font-semibold text-green-600">
              {pk(
                filtered.reduce(
                  (sum, po) =>
                    sum + calculatePaymentSummary(po.payments).totalReceived,
                  0
                )
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ViewPOModal
        po={selectedPO}
        isOpen={modals.view}
        onClose={() => closeModal("view")}
      />
      <EditPOModal
        po={selectedPO}
        isOpen={modals.edit}
        onClose={() => closeModal("edit")}
        onSave={onUpdated}
      />
      <DeleteConfirmModal
        po={selectedPO}
        isOpen={modals.delete}
        onClose={() => closeModal("delete")}
        onConfirm={onDeleted}
      />
    </div>
  );
}
