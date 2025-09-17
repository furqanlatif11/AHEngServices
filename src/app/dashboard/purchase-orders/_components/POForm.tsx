"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Plus, Upload, FileText, Hash, Calendar, DollarSign, User, Trash2, X } from "lucide-react"
import toast from "react-hot-toast"
import { PurchaseOrder } from "@prisma/client"

// Simplified types
type Client = {
  id: string
  clientName: string
  contactPerson?: string
  email?: string
  phone?: string
}

type Quotation = {
  id: string
  quoteNo: string
  grandTotal?: number
  createdAt: string
}

type PaymentTerm = "FULL_ADVANCE" | "HALF_ADVANCE" | "AFTER_DELIVERY" | "CUSTOM"
type PaymentMode = "ONLINE" | "CHEQUE" | "CASH"

type PaymentData = {
  paymentTerm: PaymentTerm
  mode: PaymentMode
  referenceNumber: string
  amount: string
}

type FormData = {
  poNumber: string
  poDate: string
  clientId: string
  referenceQuoteId: string
  subTotal: string
  gst: string
  grandTotal: string
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED"
}

type Props = {
  clients: Client[]
  onCreated(po: PurchaseOrder): void
}

// Helper functions
function getTodayISO(): string {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
}

function genPONumber(prefix = "PO") {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const s = Math.floor(Math.random() * 900 + 100)
  return `${prefix}-${y}${m}-${s}`
}

const paymentTermOptions = [
  { value: "FULL_ADVANCE", label: "100% Advance" },
  { value: "HALF_ADVANCE", label: "50% Advance, 50% After Delivery" },
  { value: "AFTER_DELIVERY", label: "100% After Delivery" },
  { value: "CUSTOM", label: "Custom Terms" },
]

const paymentModeOptions = [
  { value: "ONLINE", label: "Online Transfer" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "CASH", label: "Cash" },
]

export default function POFormSimplified({ clients, onCreated }: Props) {
  const [quotations, setQuotations] = useState<Quotation[]>([])
  const [selectedClientId, setSelectedClientId] = useState<string>("")
  const [selectedQuotationId, setSelectedQuotationId] = useState<string>("")
  const [attachments, setAttachments] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [payments, setPayments] = useState<PaymentData[]>([])

  const [formData, setFormData] = useState<FormData>({
    poNumber: genPONumber(),
    poDate: getTodayISO(),
    clientId: "",
    referenceQuoteId: "",
    subTotal: "",
    gst: "18",
    grandTotal: "",
    status: "PENDING",
  })

  // Calculate grand total when subtotal or GST changes
  useEffect(() => {
    const sub = Number.parseFloat(formData.subTotal) || 0
    const taxPercent = Number.parseFloat(formData.gst) || 0
    const taxAmount = (sub * taxPercent) / 100
    const grandTotal = sub + taxAmount
    setFormData((prev) => ({
      ...prev,
      grandTotal: grandTotal.toFixed(2),
    }))
  }, [formData.subTotal, formData.gst])

  // Fetch quotations when client changes
  useEffect(() => {
    if (!selectedClientId) {
      setQuotations([])
      return
    }

    const fetchQuotations = async () => {
      try {
        const res = await fetch(`/api/create-quotation?clientId=${selectedClientId}`)
        if (!res.ok) throw new Error("Failed to fetch quotations")
        const data = await res.json()
        const arr = Array.isArray(data) ? data : data.quotations || []
        setQuotations(arr)
      } catch {
        setQuotations([])
      }
    }

    fetchQuotations()
    setFormData((prev) => ({ ...prev, clientId: selectedClientId }))
  }, [selectedClientId])

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleClientChange = (clientId: string) => {
    setSelectedClientId(clientId)
    setSelectedQuotationId("") // Reset quotation when client changes
  }

  const handleQuotationChange = (quotationId: string) => {
    setSelectedQuotationId(quotationId)
    const selectedQuotation = quotations.find((q) => q.id === quotationId)

    if (selectedQuotation?.grandTotal) {
      const total = selectedQuotation.grandTotal
      setFormData((prev) => ({
        ...prev,
        referenceQuoteId: quotationId,
        subTotal: (total * 0.85).toFixed(2),
        gst: "18", // Keep GST as percentage
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        referenceQuoteId: quotationId,
      }))
    }
  }

  // Payment handlers
  const addPayment = () => {
    setPayments((prev) => [
      ...prev,
      {
        paymentTerm: "FULL_ADVANCE",
        mode: "ONLINE",
        referenceNumber: "",
        amount: "",
      },
    ])
  }

  const removePayment = (index: number) => {
    setPayments((prev) => prev.filter((_, i) => i !== index))
  }

  const updatePayment = (index: number, field: keyof PaymentData, value: string) => {
    setPayments((prev) => prev.map((payment, i) => (i === index ? { ...payment, [field]: value } : payment)))
  }

  const getReferenceLabel = (mode: PaymentMode): string => {
    switch (mode) {
      case "ONLINE":
        return "IBFT/TID Number"
      case "CHEQUE":
        return "Cheque Number"
      case "CASH":
        return "Receipt Number"
      default:
        return "Reference Number"
    }
  }

  // File handling
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachments((prev) => [...prev, ...files])
  }

  const removeAttachment = (idx: number) => setAttachments((prev) => prev.filter((_, i) => i !== idx))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedClientId) return toast.error("Please select a client")
    if (!formData.poNumber.trim()) return toast.error("Please enter a PO number")
    if (!formData.subTotal || Number.parseFloat(formData.subTotal) <= 0)
      return toast.error("Please enter a valid subtotal")

    // Validate payments
    for (let i = 0; i < payments.length; i++) {
      const payment = payments[i]
      if (!payment.amount || Number.parseFloat(payment.amount) <= 0) {
        return toast.error(`Please enter a valid amount for payment ${i + 1}`)
      }
      if (payment.mode !== "CASH" && !payment.referenceNumber.trim()) {
        return toast.error(`Please enter ${getReferenceLabel(payment.mode)} for payment ${i + 1}`)
      }
    }

    setLoading(true)
    try {
      let urls: string[] = []
      if (attachments.length) {
        const fd = new FormData()
        attachments.forEach((f) => fd.append("files", f))
        const uploadRes = await fetch("/api/upload", { method: "POST", body: fd })
        if (uploadRes.ok) {
          const data = await uploadRes.json()
          urls = data.urls || []
        } else {
          toast.error("Failed to upload attachments")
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
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to create purchase order")
      }

      const created = await res.json()
      toast.success(`Purchase order ${formData.poNumber} created`)
      onCreated(created)

      // Reset form
      setFormData({
        poNumber: genPONumber(),
        poDate: getTodayISO(),
        clientId: "",
        referenceQuoteId: "",
        subTotal: "",
        gst: "18",
        grandTotal: "",
        status: "PENDING",
      })
      setSelectedClientId("")
      setSelectedQuotationId("")
      setAttachments([])
      setPayments([])
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message || "Failed to create purchase order")
      } else {
        toast.error("Failed to create purchase order")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Left Column - Form Fields */}
      <div className="lg:col-span-2">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Hash className="w-4 h-4" /> PO Number *
              </label>
              <input
                type="text"
                value={formData.poNumber}
                onChange={(e) => handleInputChange("poNumber", e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                placeholder="Enter PO number"
              />
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Calendar className="w-4 h-4" /> PO Date *
              </label>
              <input
                type="date"
                value={formData.poDate}
                onChange={(e) => handleInputChange("poDate", e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <User className="w-4 h-4" /> Client *
              </label>
              <select
                value={selectedClientId}
                onChange={(e) => handleClientChange(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
              >
                <option value="">Select a client...</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.clientName}
                    {client.contactPerson ? ` - ${client.contactPerson}` : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <FileText className="w-4 h-4" /> Reference Quote
              </label>
              <select
                value={selectedQuotationId}
                onChange={(e) => handleQuotationChange(e.target.value)}
                disabled={!selectedClientId}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white disabled:opacity-50"
              >
                <option value="">{selectedClientId ? "Select quotation (optional)" : "Select client first"}</option>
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
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <DollarSign className="w-4 h-4" /> Subtotal (PKR) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.subTotal}
                onChange={(e) => handleInputChange("subTotal", e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">GST (%)</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.gst}
                  onChange={(e) => handleInputChange("gst", e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 pr-10 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                  placeholder="0.00"
                />
                <span className="absolute inset-y-0 right-3 flex items-center text-slate-500 text-sm">%</span>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">Payments</label>
              <button
                type="button"
                onClick={addPayment}
                className="flex items-center gap-2 px-3 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Payment
              </button>
            </div>

            {payments.length === 0 && (
              <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
                <p>No payments added yet</p>
                <p className="text-xs mt-1">Click &quot;Add Payment&quot; to add payment details</p>
              </div>
            )}

            {payments.map((payment, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-slate-700">Payment {index + 1}</h4>
                  <button
                    type="button"
                    onClick={() => removePayment(index)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Payment Terms *</label>
                    <select
                      value={payment.paymentTerm}
                      onChange={(e) => updatePayment(index, "paymentTerm", e.target.value as PaymentTerm)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                      {paymentTermOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Payment Mode *</label>
                    <select
                      value={payment.mode}
                      onChange={(e) => updatePayment(index, "mode", e.target.value as PaymentMode)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                      {paymentModeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      {getReferenceLabel(payment.mode)} {payment.mode !== "CASH" ? "*" : ""}
                    </label>
                    <input
                      type="text"
                      value={payment.referenceNumber}
                      onChange={(e) => updatePayment(index, "referenceNumber", e.target.value)}
                      required={payment.mode !== "CASH"}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                      placeholder={
                        payment.mode === "CASH" ? "Optional" : `Enter ${getReferenceLabel(payment.mode).toLowerCase()}`
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Amount (PKR) *</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={payment.amount}
                      onChange={(e) => updatePayment(index, "amount", e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* File Upload Section */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Upload className="w-4 h-4" /> Attachments
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
            >
              <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-600 font-medium">Click to upload files</p>
              <p className="text-sm text-slate-400 mt-1">PNG, JPG, PDF up to 10MB each</p>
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
                        <span className="text-sm font-medium text-slate-700">{file.name}</span>
                        <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>
      </div>

      {/* Right Column - Summary Panel */}
      <div className="lg:col-span-1">
        <div className="sticky top-6 space-y-6">
          {/* Summary Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Order Summary</h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-sm text-slate-600">Subtotal</span>
                <span className="font-medium text-slate-800">PKR {formData.subTotal || "0.00"}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-sm text-slate-600">GST ({formData.gst || "0"}%)</span>
                <span className="font-medium text-slate-800">
                  PKR{" "}
                  {(
                    (Number.parseFloat(formData.subTotal) || 0) *
                    ((Number.parseFloat(formData.gst) || 0) / 100)
                  ).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-t-2 border-slate-200">
                <span className="text-base font-semibold text-slate-800">Grand Total</span>
                <span className="text-xl font-bold text-blue-600">PKR {formData.grandTotal || "0.00"}</span>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Status</h3>
            <select
              value={formData.status}
              onChange={(e) => handleInputChange("status", e.target.value as FormData["status"])}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
            >
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          {/* Create PO Button */}
          <button
            type="submit"
            form="po-form"
            disabled={loading}
            onClick={handleSubmit}
            className={`w-full flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-semibold transition-all ${
              loading
                ? "bg-blue-400 cursor-not-allowed text-white"
                : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white hover:scale-105 shadow-lg"
            }`}
          >
            {loading ? (
              "Creating Purchase Order..."
            ) : (
              <>
                <Plus className="w-5 h-5" /> Create Purchase Order
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
