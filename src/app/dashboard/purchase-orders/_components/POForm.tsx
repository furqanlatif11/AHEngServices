"use client";

import type React from "react";
import { useState, useEffect, useRef } from "react";
import { Plus, Upload, FileText, Trash2, X, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import type { PurchaseOrder } from "@prisma/client";

type Client = {
  id: string;
  clientName: string;
  contactPerson?: string | null;
  email?: string | null;
  phone?: string | null;
};

type Quotation = {
  id: string;
  quoteNo: string;
  grandTotal?: number;
  createdAt: string;
};

type PaymentTerm =
  | "FULL_ADVANCE"
  | "HALF_ADVANCE"
  | "AFTER_DELIVERY"
  | "CUSTOM";
type PaymentMode = "ONLINE" | "CHEQUE" | "CASH";

type PaymentData = {
  paymentTerm: PaymentTerm;
  mode: PaymentMode;
  referenceNumber: string;
  amount: string;
};

type FormData = {
  poNumber: string;
  poDate: string;
  clientId: string;
  referenceQuoteId: string;
  subTotal: string;
  gst: string;
  grandTotal: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
};

type Props = {
  clients: Client[];
  onCreated(po: PurchaseOrder): void;
};

function getTodayISO(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(today.getDate()).padStart(2, "0")}`;
}

function genPONumber(prefix = "PO") {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const s = Math.floor(Math.random() * 900 + 100);
  return `${prefix}-${y}${m}-${s}`;
}

const paymentTermOptions = [
  { value: "FULL_ADVANCE", label: "100% Advance" },
  { value: "HALF_ADVANCE", label: "50% Advance, 50% After Delivery" },
  { value: "AFTER_DELIVERY", label: "100% After Delivery" },
  { value: "CUSTOM", label: "Custom Terms" },
];

const paymentModeOptions = [
  { value: "ONLINE", label: "Online Transfer" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "CASH", label: "Cash" },
];

export default function POFormRedesigned({ clients, onCreated }: Props) {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [quotationLoadError, setQuotationLoadError] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string>("");
  const [selectedQuotationId, setSelectedQuotationId] = useState<string>("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [payments, setPayments] = useState<PaymentData[]>([]);

  const [formData, setFormData] = useState<FormData>({
    poNumber: genPONumber(),
    poDate: getTodayISO(),
    clientId: "",
    referenceQuoteId: "",
    subTotal: "",
    gst: "18",
    grandTotal: "",
    status: "PENDING",
  });

  useEffect(() => {
    const sub = Number.parseFloat(formData.subTotal) || 0;
    const taxPercent = Number.parseFloat(formData.gst) || 0;
    const taxAmount = (sub * taxPercent) / 100;
    const grandTotal = sub + taxAmount;
    setFormData((prev) => ({
      ...prev,
      grandTotal: grandTotal.toFixed(2),
    }));
  }, [formData.subTotal, formData.gst]);

  useEffect(() => {
    if (!selectedClientId) {
      setQuotations([]);
      return;
    }

    const fetchQuotations = async () => {
      try {
        setQuotationLoadError("");
        const res = await fetch(
          `/api/create-quotation?clientId=${selectedClientId}`
        );
        if (!res.ok) {
          throw new Error(`Failed to fetch quotations (${res.status})`);
        }
        const data = await res.json();
        const arr = Array.isArray(data) ? data : data.quotations || [];
        setQuotations(arr);
      } catch (error) {
        setQuotations([]);
        const message =
          error instanceof Error
            ? error.message
            : "Unable to load quotations for this client";
        setQuotationLoadError(message);
        console.error("Unable to load client quotations:", error);
      }
    };

    fetchQuotations();
    setFormData((prev) => ({ ...prev, clientId: selectedClientId }));
  }, [selectedClientId]);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleClientChange = (clientId: string) => {
    setSelectedClientId(clientId);
    setSelectedQuotationId("");
  };

  const handleQuotationChange = (quotationId: string) => {
    setSelectedQuotationId(quotationId);
    const selectedQuotation = quotations.find((q) => q.id === quotationId);

    if (selectedQuotation?.grandTotal) {
      const total = selectedQuotation.grandTotal;
      setFormData((prev) => ({
        ...prev,
        referenceQuoteId: quotationId,
        subTotal: (total * 0.85).toFixed(2),
        gst: "18",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        referenceQuoteId: quotationId,
      }));
    }
  };

  const addPayment = () => {
    setPayments((prev) => [
      ...prev,
      {
        paymentTerm: "FULL_ADVANCE",
        mode: "ONLINE",
        referenceNumber: "",
        amount: "",
      },
    ]);
  };

  const removePayment = (index: number) => {
    setPayments((prev) => prev.filter((_, i) => i !== index));
  };

  const updatePayment = (
    index: number,
    field: keyof PaymentData,
    value: string
  ) => {
    setPayments((prev) =>
      prev.map((payment, i) =>
        i === index ? { ...payment, [field]: value } : payment
      )
    );
  };

  const getReferenceLabel = (mode: PaymentMode): string => {
    switch (mode) {
      case "ONLINE":
        return "IBFT/TID Number";
      case "CHEQUE":
        return "Cheque Number";
      case "CASH":
        return "Receipt Number";
      default:
        return "Reference Number";
    }
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachments((prev) => [...prev, ...files]);
  };

  const removeAttachment = (idx: number) =>
    setAttachments((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedClientId) return toast.error("Please select a client");
    if (!formData.poNumber.trim())
      return toast.error("Please enter a PO number");
    if (!formData.subTotal || Number.parseFloat(formData.subTotal) <= 0)
      return toast.error("Please enter a valid subtotal");

    for (let i = 0; i < payments.length; i++) {
      const payment = payments[i];
      if (!payment.amount || Number.parseFloat(payment.amount) <= 0) {
        return toast.error(`Please enter a valid amount for payment ${i + 1}`);
      }
      if (payment.mode !== "CASH" && !payment.referenceNumber.trim()) {
        return toast.error(
          `Please enter ${getReferenceLabel(payment.mode)} for payment ${i + 1}`
        );
      }
    }

    setLoading(true);
    try {
      let urls: string[] = [];
      if (attachments.length) {
        const fd = new FormData();
        attachments.forEach((f) => fd.append("files", f));
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: fd,
        });
        if (uploadRes.ok) {
          const data = await uploadRes.json();
          urls = data.urls || [];
        } else {
          toast.error("Failed to upload attachments");
        }
      }

      const res = await fetch("/api/purchase-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          poNumber: formData.poNumber,
          poDate: formData.poDate,
          clientId: selectedClientId,
          referenceQuoteId: selectedQuotationId || null,
          subTotal: Number.parseFloat(formData.subTotal),
          gst: Number.parseFloat(formData.gst) || 0,
          grandTotal: Number.parseFloat(formData.grandTotal),
          status: formData.status,
          attachments: urls,
          payments: payments.map((payment) => ({
            paymentTerm: payment.paymentTerm,
            mode: payment.mode,
            referenceNumber: payment.referenceNumber || null,
            amount: Number.parseFloat(payment.amount),
          })),
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create purchase order");
      }

      const created = await res.json();
      toast.success(`Purchase order ${formData.poNumber} created`);
      onCreated(created);

      setFormData({
        poNumber: genPONumber(),
        poDate: getTodayISO(),
        clientId: "",
        referenceQuoteId: "",
        subTotal: "",
        gst: "18",
        grandTotal: "",
        status: "PENDING",
      });
      setSelectedClientId("");
      setSelectedQuotationId("");
      setAttachments([]);
      setPayments([]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message || "Failed to create purchase order");
      } else {
        toast.error("Failed to create purchase order");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Form Sections */}
          <div className="lg:col-span-2 space-y-6">
            {/* PO Details Section */}
            <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                  1
                </div>
                PO Details
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    PO Number *
                  </label>
                  <input
                    type="text"
                    value={formData.poNumber}
                    onChange={(e) =>
                      handleInputChange("poNumber", e.target.value)
                    }
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="PO-202501-123"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    PO Date *
                  </label>
                  <input
                    type="date"
                    value={formData.poDate}
                    onChange={(e) =>
                      handleInputChange("poDate", e.target.value)
                    }
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Client & Reference Section */}
            <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                  2
                </div>
                Client Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Client *
                  </label>
                  <div className="relative">
                    <select
                      value={selectedClientId}
                      onChange={(e) => handleClientChange(e.target.value)}
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
                    >
                      <option value="">Select a client...</option>
                      {clients.map((client) => (
                        <option key={client.id} value={client.id}>
                          {client.clientName}
                          {client.contactPerson
                            ? ` - ${client.contactPerson}`
                            : ""}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                  {quotationLoadError && (
                    <p role="alert" className="mt-1 text-xs text-rose-700">
                      {quotationLoadError}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Reference Quote
                  </label>
                  <div className="relative">
                    <select
                      value={selectedQuotationId}
                      onChange={(e) => handleQuotationChange(e.target.value)}
                      disabled={!selectedClientId}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {selectedClientId
                          ? "Select quotation (optional)"
                          : "Select client first"}
                      </option>
                      {quotations.map((quotation) => (
                        <option key={quotation.id} value={quotation.id}>
                          {quotation.quoteNo}
                          {quotation.grandTotal
                            ? ` - ${new Intl.NumberFormat("en-PK", {
                                style: "currency",
                                currency: "PKR",
                                maximumFractionDigits: 0,
                              }).format(quotation.grandTotal)}`
                            : ""}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Details Section */}
            <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                  3
                </div>
                Financial Details
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Subtotal (PKR) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.subTotal}
                    onChange={(e) =>
                      handleInputChange("subTotal", e.target.value)
                    }
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    GST (%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.gst}
                    onChange={(e) => handleInputChange("gst", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>

            {/* Payments Section */}
            <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                    4
                  </div>
                  Payment Details
                </h2>
                <button
                  type="button"
                  onClick={addPayment}
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Payment
                </button>
              </div>

              {payments.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  <p className="text-slate-700 font-medium">
                    No payments added yet
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Click &quot;Add Payment&quot; to add payment details
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {payments.map((payment, index) => (
                    <div
                      key={index}
                      className="border border-slate-200 rounded-lg p-4 bg-slate-50"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-slate-900">
                          Payment {index + 1}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removePayment(index)}
                          className="text-red-600 hover:text-red-700 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Payment Terms *
                          </label>
                          <div className="relative">
                            <select
                              value={payment.paymentTerm}
                              onChange={(e) =>
                                updatePayment(
                                  index,
                                  "paymentTerm",
                                  e.target.value as PaymentTerm
                                )
                              }
                              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
                            >
                              {paymentTermOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Payment Mode *
                          </label>
                          <div className="relative">
                            <select
                              value={payment.mode}
                              onChange={(e) =>
                                updatePayment(
                                  index,
                                  "mode",
                                  e.target.value as PaymentMode
                                )
                              }
                              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
                            >
                              {paymentModeOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">
                            {getReferenceLabel(payment.mode)}{" "}
                            {payment.mode !== "CASH" ? "*" : ""}
                          </label>
                          <input
                            type="text"
                            value={payment.referenceNumber}
                            onChange={(e) =>
                              updatePayment(
                                index,
                                "referenceNumber",
                                e.target.value
                              )
                            }
                            required={payment.mode !== "CASH"}
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder={
                              payment.mode === "CASH"
                                ? "Optional"
                                : `Enter ${getReferenceLabel(
                                    payment.mode
                                  ).toLowerCase()}`
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Amount (PKR) *
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={payment.amount}
                            onChange={(e) =>
                              updatePayment(index, "amount", e.target.value)
                            }
                            required
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="0.00"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Attachments Section */}
            <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                  5
                </div>
                Attachments
              </h2>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer"
              >
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-900 font-semibold">
                  Click to upload files
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  PNG, JPG, PDF up to 10MB each
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />

              {attachments.length > 0 && (
                <div className="mt-4 space-y-2">
                  {attachments.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-slate-400" />
                        <div>
                          <span className="text-sm font-medium text-slate-900">
                            {file.name}
                          </span>
                          <p className="text-xs text-slate-500">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttachment(index)}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Summary & Status */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 p-8 shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-blue-900 mb-8">
                  Order Summary
                </h3>

                <div className="space-y-5">
                  <div className="flex justify-between items-center pb-4 border-b-2 border-blue-200">
                    <span className="text-sm font-medium text-blue-700">
                      Subtotal
                    </span>
                    <span className="font-semibold text-blue-900 text-lg">
                      PKR {formData.subTotal || "0.00"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pb-4 border-b-2 border-blue-200">
                    <span className="text-sm font-medium text-blue-700">
                      GST ({formData.gst || "0"}%)
                    </span>
                    <span className="font-semibold text-blue-900 text-lg">
                      PKR{" "}
                      {(
                        (Number.parseFloat(formData.subTotal) || 0) *
                        ((Number.parseFloat(formData.gst) || 0) / 100)
                      ).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t-4 border-blue-600 bg-white rounded-lg p-4 -mx-4 px-4">
                    <span className="font-bold text-blue-900 text-lg">
                      Grand Total
                    </span>
                    <span className="text-xl font-bold text-blue-600">
                      <span className="text-sm">PKR</span>{" "}
                      {formData.grandTotal || "0.00"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Status
                </h3>
                <div className="relative">
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      handleInputChange(
                        "status",
                        e.target.value as FormData["status"]
                      )
                    }
                    className={`w-full px-4 py-3 rounded-lg border-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none font-semibold cursor-pointer ${
                      formData.status === "PENDING"
                        ? "border-yellow-400 bg-yellow-50 text-yellow-900"
                        : formData.status === "APPROVED"
                        ? "border-green-400 bg-green-50 text-green-900"
                        : formData.status === "REJECTED"
                        ? "border-red-400 bg-red-50 text-red-900"
                        : "border-blue-400 bg-blue-50 text-blue-900"
                    }`}
                  >
                    <option value="PENDING">⏳ Pending</option>
                    <option value="APPROVED">✓ Approved</option>
                    <option value="REJECTED">✕ Rejected</option>
                    <option value="COMPLETED">✓✓ Completed</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                </div>

                <div className="mt-4 p-3 rounded-lg text-sm font-medium text-center">
                  {formData.status === "PENDING" && (
                    <div className="bg-yellow-100 text-yellow-800 rounded-lg py-2">
                      Awaiting approval
                    </div>
                  )}
                  {formData.status === "APPROVED" && (
                    <div className="bg-green-100 text-green-800 rounded-lg py-2">
                      Ready to proceed
                    </div>
                  )}
                  {formData.status === "REJECTED" && (
                    <div className="bg-red-100 text-red-800 rounded-lg py-2">
                      Needs revision
                    </div>
                  )}
                  {formData.status === "COMPLETED" && (
                    <div className="bg-blue-100 text-blue-800 rounded-lg py-2">
                      Order completed
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition ${
                  loading
                    ? "cursor-not-allowed bg-brand/60 text-white"
                    : "bg-brand text-white hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                }`}
              >
                {loading ? (
                  "Creating..."
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    Create Purchase Order
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      
    </div>
  );
}
