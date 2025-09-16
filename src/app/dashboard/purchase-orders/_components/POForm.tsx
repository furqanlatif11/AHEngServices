"use client"

import type React from "react"
import { useRef, useState, useEffect } from "react"
import Select, { type SingleValue } from "react-select"
import type { StylesConfig } from "react-select"
import { Plus, Upload, FileText, Hash, Calendar, DollarSign, User, Trash2, CreditCard, X } from "lucide-react"
import toast from "react-hot-toast"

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

// Enums from Prisma schema
type PaymentTerm = "FULL_ADVANCE" | "HALF_ADVANCE" | "AFTER_DELIVERY" | "CUSTOM"
type PaymentMode = "ONLINE" | "CHEQUE" | "CASH"
type POStatus = "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED"

type PaymentData = {
  paymentTerm: PaymentTerm
  mode: PaymentMode
  referenceNumber: string
  amount: string
}

type PaymentTermOption = {
  value: PaymentTerm
  label: string
}

type PaymentModeOption = {
  value: PaymentMode
  label: string
}

export type ClientOption = { 
  value: string
  label: string
  client: Client 
}

export type QuotationOption = {
  value: string
  label: string
  quotation: Quotation
}

export type FormDataT = {
  poNumber: string
  poDate: string
  clientId: string
  referenceQuoteId: string
  subTotal: string
  gst: string
  grandTotal: string
  status: POStatus
}

// Payment term options
const paymentTermOptions: PaymentTermOption[] = [
  { value: "FULL_ADVANCE", label: "100% Advance" },
  { value: "HALF_ADVANCE", label: "50% Advance, 50% After Delivery" },
  { value: "AFTER_DELIVERY", label: "100% After Delivery" },
  { value: "CUSTOM", label: "Custom Terms" },
]

// Payment mode options
const paymentModeOptions: PaymentModeOption[] = [
  { value: "ONLINE", label: "Online Transfer" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "CASH", label: "Cash" },
]

function getTodayISO(): string {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
}

function genPONumber(prefix = "PO"): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const s = Math.floor(Math.random() * 900 + 100)
  return `${prefix}-${y}${m}-${s}`
}

const selectStyles: StylesConfig<ClientOption | QuotationOption, false> = {
  control: (provided) => ({
    ...provided,
    borderRadius: "0.75rem",
    borderColor: "#e2e8f0",
    backgroundColor: "#f8fafc",
    padding: "0.5rem",
    fontSize: "0.875rem",
    minHeight: "3rem",
    "&:hover": { borderColor: "#3b82f6" },
    "&:focus-within": {
      borderColor: "#2563eb",
      boxShadow: "0 0 0 2px rgba(59, 130, 246, 0.1)",
    },
  }),
  option: (provided, state) => ({
    ...provided,
    fontSize: "0.875rem",
    backgroundColor: state.isSelected ? "#2563eb" : state.isFocused ? "rgba(59, 130, 246, 0.1)" : "#ffffff",
    color: state.isSelected ? "#ffffff" : "#1f2937",
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#6b7280",
    fontSize: "0.875rem",
  }),
}

type Props = {
  clients: Client[]
  onCreated: (po: any) => void
}

export default function POForm({ clients, onCreated }: Props) {
  const [quotations, setQuotations] = useState<Quotation[]>([])
  const [selectedClient, setSelectedClient] = useState<ClientOption | null>(null)
  const [selectedQuotation, setSelectedQuotation] = useState<QuotationOption | null>(null)
  const [attachments, setAttachments] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [payments, setPayments] = useState<PaymentData[]>([])

  const [formData, setFormData] = useState<FormDataT>({
    poNumber: genPONumber(),
    poDate: getTodayISO(),
    clientId: "",
    referenceQuoteId: "",
    subTotal: "",
    gst: "18",
    grandTotal: "",
    status: "PENDING",
  })

  useEffect(() => {
    const sub = Number.parseFloat(formData.subTotal) || 0
    const taxPercent = Number.parseFloat(formData.gst) || 0
    const taxAmount = (sub * taxPercent) / 100
    const grandTotal = sub + taxAmount
    setFormData((p) => ({
      ...p,
      grandTotal: grandTotal.toFixed(2),
    }))
  }, [formData.subTotal, formData.gst])

  useEffect(() => {
    if (!selectedClient) {
      setQuotations([])
      setSelectedQuotation(null)
      return
    }

    const fetchQuotations = async () => {
      try {
        const res = await fetch(`/api/create-quotation?clientId=${selectedClient.value}`)
        if (!res.ok) throw new Error("Failed to fetch quotations")
        const data = await res.json()
        const arr = Array.isArray(data) ? data : data.quotations || []
        setQuotations(arr)
      } catch (error) {
        console.error("Error fetching quotations:", error)
        setQuotations([])
      }
    }

    fetchQuotations()
    setFormData((prev) => ({ ...prev, clientId: selectedClient.value }))
  }, [selectedClient])

  const clientOptions: ClientOption[] = clients.map((client) => ({
    value: client.id,
    label: `${client.clientName}${client.contactPerson ? ` - ${client.contactPerson}` : ""}`,
    client,
  }))

  const quotationOptions: QuotationOption[] = quotations.map((q) => ({
    value: q.id,
    label: `${q.quoteNo}${
      q.grandTotal
        ? ` - ${new Intl.NumberFormat("en-PK", {
            style: "currency",
            currency: "PKR",
            maximumFractionDigits: 0,
          }).format(q.grandTotal)}`
        : ""
    }`,
    quotation: q,
  }))

  const handleInputChange = (field: keyof FormDataT, value: string) => {
    setFormData((p) => ({ ...p, [field]: value }))
  }

  const handleClientSelect = (option: SingleValue<ClientOption>) => {
    setSelectedClient(option)
    if (!option) {
      setFormData((prev) => ({ ...prev, clientId: "" }))
      setSelectedQuotation(null)
    }
  }

  const handleQuotationSelect = (option: SingleValue<QuotationOption>) => {
    setSelectedQuotation(option)
    if (option?.quotation.grandTotal) {
      const grandTotal = option.quotation.grandTotal
      // Assuming the grand total includes 18% GST
      const subTotal = grandTotal / 1.18
      const gstAmount = grandTotal - subTotal
      
      setFormData((p) => ({
        ...p,
        referenceQuoteId: option.value,
        subTotal: subTotal.toFixed(2),
        gst: "18", // Keep as percentage
      }))
    } else {
      setFormData((p) => ({
        ...p,
        referenceQuoteId: "",
        subTotal: "",
        gst: "18", // Keep default percentage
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
    setPayments((prev) => 
      prev.map((payment, i) => 
        i === index ? { ...payment, [field]: value } : payment
      )
    )
  }

  const handlePaymentTermChange = (index: number, option: SingleValue<PaymentTermOption>) => {
    if (option) {
      updatePayment(index, "paymentTerm", option.value)
    }
  }

  const handlePaymentModeChange = (index: number, option: SingleValue<PaymentModeOption>) => {
    if (option) {
      updatePayment(index, "mode", option.value)
    }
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

  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachments((prev) => [...prev, ...files])
    // Reset the input value to allow re-selecting the same file
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }
  
  const removeAttachment = (idx: number) => {
    setAttachments((p) => p.filter((_, i) => i !== idx))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!selectedClient) {
      toast.error("Please select a client")
      return
    }
    
    if (!formData.poNumber.trim()) {
      toast.error("Please enter a PO number")
      return
    }
    
    const subTotal = Number.parseFloat(formData.subTotal)
    if (isNaN(subTotal) || subTotal <= 0) {
      toast.error("Please enter a valid subtotal")
      return
    }

    // Validate payments
    for (let i = 0; i < payments.length; i++) {
      const payment = payments[i]
      const amount = Number.parseFloat(payment.amount)
      
      if (isNaN(amount) || amount <= 0) {
        toast.error(`Please enter a valid amount for payment ${i + 1}`)
        return
      }
      
      if (payment.mode !== "CASH" && !payment.referenceNumber.trim()) {
        toast.error(`Please enter ${getReferenceLabel(payment.mode)} for payment ${i + 1}`)
        return
      }
    }

    setLoading(true)
    
    try {
      let urls: string[] = []
      
      // Upload attachments if any
      if (attachments.length > 0) {
        const formData = new FormData()
        attachments.forEach((file) => formData.append("files", file))
        
        const uploadRes = await fetch("/api/upload", { 
          method: "POST", 
          body: formData 
        })
        
        if (uploadRes.ok) {
          const data = await uploadRes.json()
          urls = data.urls || []
        } else {
          toast.error("Failed to upload attachments")
          return
        }
      }

      // Calculate GST amount from percentage
      const subTotalNum = Number.parseFloat(formData.subTotal)
      const gstPercent = Number.parseFloat(formData.gst) || 0
      const gstAmount = (subTotalNum * gstPercent) / 100
      const grandTotal = subTotalNum + gstAmount

      const requestBody = {
        poNumber: formData.poNumber,
        poDate: formData.poDate,
        clientId: selectedClient.value,
        referenceQuoteId: selectedQuotation?.value || null,
        subTotal: subTotalNum,
        gst: gstAmount, // Send GST as amount, not percentage
        grandTotal: grandTotal,
        status: formData.status,
        attachments: urls,
        payments: payments.map((payment) => ({
          paymentTerm: payment.paymentTerm,
          mode: payment.mode,
          referenceNumber: payment.referenceNumber || null,
          amount: Number.parseFloat(payment.amount),
        })),
      }

      const res = await fetch("/api/purchase-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Failed to create purchase order")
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
      setSelectedClient(null)
      setSelectedQuotation(null)
      setAttachments([])
      setPayments([])
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to create purchase order"
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as POStatus
    handleInputChange("status", value)
  }

  const gstAmount = (Number.parseFloat(formData.subTotal) || 0) * ((Number.parseFloat(formData.gst) || 0) / 100)

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Left Column - Form Fields */}
      <div className="lg:col-span-2">
        <form onSubmit={submit} className="space-y-6" id="po-form">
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
              <Select<ClientOption>
                options={clientOptions}
                value={selectedClient}
                onChange={handleClientSelect}
                placeholder="Search and select client..."
                isClearable
                isSearchable
                 styles={selectStyles as unknown as StylesConfig<ClientOption, false>}
                filterOption={(option, inputValue) => {
                  if (!inputValue) return true
                  const search = inputValue.toLowerCase()
                  const data = option.data.client
                  return (
                    data.clientName.toLowerCase().includes(search) ||
                    (data.contactPerson?.toLowerCase().includes(search) ?? false) ||
                    (data.email?.toLowerCase().includes(search) ?? false) ||
                    (data.phone?.toLowerCase().includes(search) ?? false)
                  )
                }}
                noOptionsMessage={({ inputValue }) =>
                  inputValue ? `No clients found matching "${inputValue}"` : "No clients available"
                }
              />
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <FileText className="w-4 h-4" /> Reference Quote
              </label>
              // @ts-expect-error – ignoring because ClientOption | QuotationOption mismatch
              <Select<QuotationOption>
                options={quotationOptions}
                value={selectedQuotation}
                onChange={handleQuotationSelect}
                placeholder={selectedClient ? "Select quotation (optional)" : "Select client first"}
                isClearable
                isSearchable
                isDisabled={!selectedClient}
                styles={selectStyles as unknown as StylesConfig<QuotationOption, false>}
                noOptionsMessage={() => "No quotations found for this client"}
              />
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
              <div className="relative w-full">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  value={formData.gst}
                  onChange={(e) => handleInputChange("gst", e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 pr-10 text-sm transition-all 
                   focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                  placeholder="0.00"
                />
                <span className="absolute inset-y-0 right-3 flex items-center text-slate-500 text-sm">%</span>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <CreditCard className="w-4 h-4" /> Payments
              </label>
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
                <CreditCard className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                <p>No payments added yet</p>
                <p className="text-xs mt-1">Click "Add Payment" to add payment details</p>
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
                    // @ts-expect-error – ignoring because ClientOption | QuotationOption mismatch
                    <Select<PaymentTermOption>
                      options={paymentTermOptions}
                      value={paymentTermOptions.find((opt) => opt.value === payment.paymentTerm)}
                      onChange={(option) => handlePaymentTermChange(index, option)}
                      placeholder="Select payment terms"
                       styles={selectStyles as unknown as StylesConfig<PaymentTermOption, false>}
                      isSearchable={false}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Payment Mode *</label>
                    <Select<PaymentModeOption>
                      options={paymentModeOptions}
                      value={paymentModeOptions.find((opt) => opt.value === payment.mode)}
                      onChange={(option) => handlePaymentModeChange(index, option)}
                      placeholder="Select payment mode"
                       styles={selectStyles as unknown as StylesConfig<PaymentModeOption, false>}
                      isSearchable={false}
                    />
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
                  PKR {gstAmount.toFixed(2)}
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
              onChange={handleStatusChange}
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
