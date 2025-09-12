"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X, Upload, FileText, Calendar, User, Hash, DollarSign, CheckCircle, Clock, AlertCircle, XCircle, ChevronDown, Plus, Eye, Trash2 } from "lucide-react"
import Select from "react-select"
import type { StylesConfig } from "react-select"
import toast from "react-hot-toast"

interface Client {
  id: string
  clientName: string
  contactPerson?: string
  email?: string
  phone?: string
  address?: string
  city?: string
  country?: string
  industry?: string
}

interface Quotation {
  id: string
  quoteNo: string
  grandTotal?: number
  createdAt: string
}

interface PurchaseOrder {
  id: string
  poNumber: string
  poDate: string
  client: Client
  referenceQuote?: Quotation
  subTotal: number
  gst: number
  grandTotal: number
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED"
  attachments?: { id: string; url: string }[]
  createdAt: string
}

interface FormData {
  poNumber: string
  poDate: string
  clientId: string
  referenceQuoteId: string
  subTotal: string
  gst: string
  grandTotal: string
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED"
}

type ClientOption = {
  value: string
  label: string
  client: Client
}

type QuotationOption = {
  value: string
  label: string
  quotation: Quotation
}

function getTodayISO(): string {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
}

function genPONumber(prefix = "PO") {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const s = Math.floor(Math.random() * 900 + 100)
  return `${prefix}-${y}${m}-${s}`
}

const currency = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 0,
})

function pk(n: number) {
  return currency.format(n)
}

export default function PurchaseOrdersPage() {
  // State for data
  const [clients, setClients] = useState<Client[]>([])
  const [quotations, setQuotations] = useState<Quotation[]>([])
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([])
  
  // State for form
  const [formData, setFormData] = useState<FormData>({
    poNumber: genPONumber(),
    poDate: getTodayISO(),
    clientId: "",
    referenceQuoteId: "",
    subTotal: "",
    gst: "",
    grandTotal: "",
    status: "PENDING"
  })
  
  // State for selections
  const [selectedClient, setSelectedClient] = useState<ClientOption | null>(null)
  const [selectedQuotation, setSelectedQuotation] = useState<QuotationOption | null>(null)
  
  // State for UI
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [attachments, setAttachments] = useState<File[]>([])
  const [isLoadingData, setIsLoadingData] = useState(true)
  
  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Select styles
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

  // Fetch initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setIsLoadingData(true)
        
        // Fetch clients
        const clientsRes = await fetch("/api/clients", { cache: "no-store" })
        if (clientsRes.ok) {
          const clientsData = await clientsRes.json()
          setClients(clientsData)
        } else {
          setError("Failed to fetch clients")
        }

        // Fetch purchase orders
        const poRes = await fetch("/api/purchase-orders")
        if (poRes.ok) {
          const poData = await poRes.json()
          setPurchaseOrders(poData)
        } else {
          console.error("Failed to fetch purchase orders")
        }
      } catch (err) {
        console.error("Error fetching initial data:", err)
        setError("Failed to load data: " + (err as Error).message)
      } finally {
        setIsLoadingData(false)
      }
    }
    fetchInitialData()
  }, [])

  // Fetch quotations when client is selected
  useEffect(() => {
  if (!selectedClient) return;

  const fetchQuotations = async () => {
    try {
      const res = await fetch(`/api/create-quotation?clientId=${selectedClient.value}`);
      if (!res.ok) throw new Error("Failed to fetch quotations");

      const data = await res.json();

      // If API returns { quotations: [...] }
      const quotationsArray = Array.isArray(data) ? data : data.quotations || [];

      setQuotations(quotationsArray);
    } catch (err) {
      console.error("Error fetching quotations:", err);
      setQuotations([]); // fallback empty
    }
  };

  fetchQuotations();

  setFormData((prev) => ({ ...prev, clientId: selectedClient.value }));
}, [selectedClient]);


  // Auto-calculate grand total
  useEffect(() => {
    const subTotal = parseFloat(formData.subTotal) || 0
    const gst = parseFloat(formData.gst) || 0
    const grandTotal = subTotal + gst
    
    setFormData(prev => ({ ...prev, grandTotal: grandTotal.toFixed(2) }))
  }, [formData.subTotal, formData.gst])

  // Create client options
  const clientOptions: ClientOption[] = clients.map((client) => ({
    value: client.id,
    label: `${client.clientName}${client.contactPerson ? ` - ${client.contactPerson}` : ""}`,
    client: client,
  }))

  // Create quotation options
  const quotationOptions: QuotationOption[] = quotations.map((quotation) => ({
    value: quotation.id,
    label: `${quotation.quoteNo}${quotation.grandTotal ? ` - ${pk(quotation.grandTotal)}` : ""}`,
    quotation: quotation,
  }))

  // Handle form input changes
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError("")
  }

  // Handle file uploads
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachments(prev => [...prev, ...files])
  }

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index))
  }

  // Handle quotation selection and auto-fill
  const handleQuotationSelect = (option: QuotationOption | null) => {
    setSelectedQuotation(option)
    if (option) {
      setFormData(prev => ({ 
        ...prev, 
        referenceQuoteId: option.value,
        subTotal: option.quotation.grandTotal ? (option.quotation.grandTotal * 0.85).toFixed(2) : "", // Assume 15% discount for example
        gst: option.quotation.grandTotal ? (option.quotation.grandTotal * 0.15).toFixed(2) : "", // 15% GST
      }))
    } else {
      setFormData(prev => ({ 
        ...prev, 
        referenceQuoteId: "",
        subTotal: "",
        gst: ""
      }))
    }
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Validation
      if (!selectedClient) {
        throw new Error("Please select a client")
      }
      if (!formData.poNumber.trim()) {
        throw new Error("Please enter a PO number")
      }
      if (!formData.subTotal || parseFloat(formData.subTotal) <= 0) {
        throw new Error("Please enter a valid subtotal")
      }

      // Upload attachments if any
      let attachmentUrls: string[] = []
      if (attachments.length > 0) {
        const uploadFormData = new FormData()
        attachments.forEach(file => uploadFormData.append('files', file))
        
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: uploadFormData
        })
        
        if (uploadRes.ok) {
          const uploadData = await uploadRes.json()
          attachmentUrls = uploadData.urls || []
        } else {
          console.warn("Failed to upload attachments, continuing without them")
        }
      }

      // Create purchase order
      const poData = {
        poNumber: formData.poNumber,
        poDate: formData.poDate,
        clientId: selectedClient.value,
        referenceQuoteId: selectedQuotation?.value || null,
        subTotal: parseFloat(formData.subTotal),
        gst: parseFloat(formData.gst) || 0,
        grandTotal: parseFloat(formData.grandTotal),
        status: formData.status,
        attachments: attachmentUrls,
      }

      const res = await fetch("/api/purchase-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(poData),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Failed to create purchase order")
      }

      const newPO = await res.json()
      setPurchaseOrders(prev => [newPO, ...prev])
      
      // Reset form
      setFormData({
        poNumber: genPONumber(),
        poDate: getTodayISO(),
        clientId: "",
        referenceQuoteId: "",
        subTotal: "",
        gst: "",
        grandTotal: "",
        status: "PENDING"
      })
      setSelectedClient(null)
      setSelectedQuotation(null)
      setAttachments([])
      
      setSuccess("Purchase order created successfully!")
      toast.success(`Purchase order ${formData.poNumber} created successfully!`)
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(""), 3000)
      
    } catch (err: any) {
      const errorMessage = err.message || "Failed to create purchase order"
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Status styling
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'APPROVED':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'COMPLETED':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'REJECTED':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="w-4 h-4" />
      case 'APPROVED':
        return <CheckCircle className="w-4 h-4" />
      case 'COMPLETED':
        return <CheckCircle className="w-4 h-4" />
      case 'REJECTED':
        return <XCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  if (isLoadingData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading purchase orders...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl space-y-8 p-6">
        {/* Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl">
          <div className="relative z-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
                    <FileText className="h-8 w-8" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">Purchase Orders</h1>
                    <p className="text-blue-100">Create and manage purchase orders</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-xl bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/20">
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="h-4 w-4" />
                    <span>Total: {purchaseOrders.length}</span>
                  </div>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/20">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>Pending: {purchaseOrders.filter(po => po.status === 'PENDING').length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 backdrop-blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-indigo-400/20 backdrop-blur-3xl" />
        </div>

        {/* Alert Messages */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center gap-3 rounded-xl px-6 py-4 bg-red-50 text-red-800 border border-red-200"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{error}</span>
              <button
                onClick={() => setError("")}
                className="ml-auto text-red-500 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
          
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center gap-3 rounded-xl px-6 py-4 bg-emerald-50 text-emerald-800 border border-emerald-200"
            >
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{success}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Create Purchase Order Form */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
              <div className="mb-8 flex items-center gap-3">
                <div className="rounded-lg bg-blue-100 p-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800">Create New Purchase Order</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* PO Number */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <Hash className="w-4 h-4" />
                      PO Number *
                    </label>
                    <input
                      type="text"
                      value={formData.poNumber}
                      onChange={(e) => handleInputChange('poNumber', e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                      placeholder="Enter PO number"
                    />
                  </div>

                  {/* PO Date */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <Calendar className="w-4 h-4" />
                      PO Date *
                    </label>
                    <input
                      type="date"
                      value={formData.poDate}
                      onChange={(e) => handleInputChange('poDate', e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Client Selector */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <User className="w-4 h-4" />
                      Client *
                    </label>
                    <Select
                      options={clientOptions}
                      value={selectedClient}
                      onChange={setSelectedClient}
                      placeholder="Search and select client..."
                      isClearable
                      isSearchable
                      styles={selectStyles}
                      filterOption={(option, inputValue) => {
                        if (!inputValue) return true
                        const searchTerm = inputValue.toLowerCase()
                        const clientOption = option as { data: ClientOption }
                        return (
                          clientOption.data.client.clientName.toLowerCase().includes(searchTerm) ||
                          (clientOption.data.client.contactPerson?.toLowerCase().includes(searchTerm) ?? false) ||
                          (clientOption.data.client.email?.toLowerCase().includes(searchTerm) ?? false) ||
                          (clientOption.data.client.phone?.toLowerCase().includes(searchTerm) ?? false)
                        )
                      }}
                      noOptionsMessage={({ inputValue }) =>
                        inputValue ? `No clients found matching "${inputValue}"` : "No clients available"
                      }
                    />
                  </div>

                  {/* Quotation Selector */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <FileText className="w-4 h-4" />
                      Reference Quote
                    </label>
                    <Select
                      options={quotationOptions}
                      value={selectedQuotation}
                      onChange={handleQuotationSelect}
                      placeholder={selectedClient ? "Select quotation (optional)" : "Select client first"}
                      isClearable
                      isSearchable
                      isDisabled={!selectedClient}
                      styles={selectStyles}
                      noOptionsMessage={() => "No quotations found for this client"}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {/* Subtotal */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <DollarSign className="w-4 h-4" />
                      Subtotal (PKR) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.subTotal}
                      onChange={(e) => handleInputChange('subTotal', e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                      placeholder="0.00"
                    />
                  </div>

                  {/* GST */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      GST (PKR)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.gst}
                      onChange={(e) => handleInputChange('gst', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                      placeholder="0.00"
                    />
                  </div>

                  {/* Grand Total */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      Grand Total (PKR)
                    </label>
                    <div className="w-full rounded-lg border border-slate-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 font-semibold">
                      {formData.grandTotal ? pk(parseFloat(formData.grandTotal)) : "0.00"}
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value as any)}
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>

                {/* File Attachments */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <Upload className="w-4 h-4" />
                    Attachments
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
                  
                  {/* Attachment List */}
                  {attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-slate-400" />
                            <div>
                              <span className="text-sm font-medium text-slate-700">{file.name}</span>
                              <p className="text-xs text-slate-500">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </p>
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

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-semibold transition-all ${
                    loading
                      ? "bg-blue-400 cursor-not-allowed text-white"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white hover:scale-105 shadow-lg"
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      Creating Purchase Order...
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Create Purchase Order
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Purchase Orders Summary */}
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">Total Purchase Orders</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">{purchaseOrders.length}</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <FileText className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">Pending Orders</p>
                    <p className="text-3xl font-bold text-yellow-600 mt-1">
                      {purchaseOrders.filter(po => po.status === 'PENDING').length}
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-100 rounded-xl">
                    <Clock className="w-8 h-8 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Purchase Orders */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Recent Purchase Orders</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View All
                </button>
              </div>
              
              <div className="space-y-3">
                {purchaseOrders.slice(0, 5).map((po) => (
                  <div key={po.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">{po.poNumber}</p>
                      <p className="text-xs text-slate-500 truncate mt-1">{po.client.clientName}</p>
                      <p className="text-xs text-slate-400 mt-1">{pk(po.grandTotal)}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusStyle(po.status)}`}>
                        {getStatusIcon(po.status)}
                        {po.status}
                      </span>
                    </div>
                  </div>
                ))}
                
                {purchaseOrders.length === 0 && (
                  <div className="text-center py-8 text-slate-500">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="font-medium">No purchase orders yet</p>
                    <p className="text-sm">Create your first purchase order above</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Orders Table */}
        {purchaseOrders.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-100 p-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-slate-800">All Purchase Orders</h2>
                    <p className="text-sm text-slate-600">Manage and track your purchase orders</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search orders..."
                      className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                      PO Details
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Client
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Quote Reference
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Amount (PKR)
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Status
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {purchaseOrders.map((po, index) => (
                    <tr key={po.id} className={`hover:bg-blue-50/30 transition-all duration-200 ${index % 2 === 0 ? 'bg-slate-50/30' : ''}`}>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="flex items-start gap-3">
                          <div className="rounded-lg bg-blue-100 p-2">
                            <Hash className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-800">{po.poNumber}</div>
                            <div className="text-xs text-slate-500 mt-1">
                              {new Date(po.poDate).toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="flex items-start gap-3">
                          <div className="rounded-lg bg-slate-100 p-2">
                            <User className="h-4 w-4 text-slate-600" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-800">{po.client.clientName}</div>
                            {po.client.contactPerson && (
                              <div className="text-xs text-slate-500 mt-1">{po.client.contactPerson}</div>
                            )}
                            {po.client.email && (
                              <div className="text-xs text-slate-400 mt-1">{po.client.email}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        {po.referenceQuote ? (
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-slate-400" />
                            <div>
                              <div className="text-sm font-medium text-slate-800">
                                {po.referenceQuote.quoteNo}
                              </div>
                              {po.referenceQuote.grandTotal && (
                                <div className="text-xs text-slate-500">
                                  {pk(po.referenceQuote.grandTotal)}
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400 italic">No reference</span>
                        )}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-right">
                        <div>
                          <div className="text-lg font-bold text-slate-800">
                            {pk(po.grandTotal)}
                          </div>
                          <div className="text-xs text-slate-500 space-y-1">
                            <div>Subtotal: {pk(po.subTotal)}</div>
                            <div>GST: {pk(po.gst)}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-center">
                        <span className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium border ${getStatusStyle(po.status)}`}>
                          {getStatusIcon(po.status)}
                          {po.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => {
                              console.log('View PO:', po.id)
                            }}
                            className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {po.attachments && po.attachments.length > 0 && (
                            <div className="flex items-center gap-1 text-slate-400" title={`${po.attachments.length} attachments`}>
                              <FileText className="w-4 h-4" />
                              <span className="text-xs">{po.attachments.length}</span>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-blue-50 border-t border-slate-200 flex items-center justify-between">
              <div className="text-sm text-slate-600">
                Showing <span className="font-semibold">1</span> to{" "}
                <span className="font-semibold">{purchaseOrders.length}</span> of{" "}
                <span className="font-semibold">{purchaseOrders.length}</span> results
              </div>
              <div className="text-sm text-slate-500">
                Total Value: <span className="font-semibold text-slate-800">
                  {pk(purchaseOrders.reduce((sum, po) => sum + po.grandTotal, 0))}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}