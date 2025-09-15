"use client";

import { useRef, useState, useEffect } from "react";
import Select from "react-select";
import type { StylesConfig } from "react-select";
import { Plus, Upload, FileText, Hash, Calendar, DollarSign, User, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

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

export type ClientOption = { value: string; label: string; client: Client };
export type QuotationOption = { value: string; label: string; quotation: Quotation };

export type FormDataT = {
  poNumber: string;
  poDate: string;
  clientId: string;
  referenceQuoteId: string;
  subTotal: string;
  gst: string;
  grandTotal: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
};

function getTodayISO(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

function genPONumber(prefix = "PO") {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const s = Math.floor(Math.random() * 900 + 100);
  return `${prefix}-${y}${m}-${s}`;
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
};

type Props = {
  clients: Client[];
  onCreated(po: any): void;
};

export default function POForm({ clients, onCreated }: Props) {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [selectedClient, setSelectedClient] = useState<ClientOption | null>(null);
  const [selectedQuotation, setSelectedQuotation] = useState<QuotationOption | null>(null);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<FormDataT>({
    poNumber: genPONumber(),
    poDate: getTodayISO(),
    clientId: "",
    referenceQuoteId: "",
    subTotal: "",
    gst: "",
    grandTotal: "",
    status: "PENDING",
  });

  useEffect(() => {
    const sub = parseFloat(formData.subTotal) || 0;
    const tax = parseFloat(formData.gst) || 0;
    setFormData((p) => ({ ...p, grandTotal: (sub + tax).toFixed(2) }));
  }, [formData.subTotal, formData.gst]);

  useEffect(() => {
    if (!selectedClient) return;
    (async () => {
      try {
        const res = await fetch(`/api/create-quotation?clientId=${selectedClient.value}`);
        if (!res.ok) throw new Error("Failed to fetch quotations");
        const data = await res.json();
        const arr = Array.isArray(data) ? data : data.quotations || [];
        setQuotations(arr);
      } catch (e) {
        setQuotations([]);
      }
    })();
    setFormData((prev) => ({ ...prev, clientId: selectedClient.value }));
  }, [selectedClient]);

  const clientOptions: ClientOption[] = clients.map((client) => ({
    value: client.id,
    label: `${client.clientName}${client.contactPerson ? ` - ${client.contactPerson}` : ""}`,
    client,
  }));

  const quotationOptions: QuotationOption[] = quotations.map((q) => ({
    value: q.id,
    label: `${q.quoteNo}${q.grandTotal ? ` - ${new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(q.grandTotal)}` : ""}`,
    quotation: q,
  }));

  const handleInputChange = (field: keyof FormDataT, value: string) => {
    setFormData((p) => ({ ...p, [field]: value }));
  };

  const handleQuotationSelect = (option: QuotationOption | null) => {
    setSelectedQuotation(option);
    if (option?.quotation.grandTotal) {
      const g = option.quotation.grandTotal;
      setFormData((p) => ({
        ...p,
        referenceQuoteId: option.value,
        subTotal: (g * 0.85).toFixed(2),
        gst: (g * 0.15).toFixed(2),
      }));
    } else {
      setFormData((p) => ({ ...p, referenceQuoteId: "", subTotal: "", gst: "" }));
    }
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachments((prev) => [...prev, ...files]);
  };
  const removeAttachment = (idx: number) => setAttachments((p) => p.filter((_, i) => i !== idx));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient) return toast.error("Please select a client");
    if (!formData.poNumber.trim()) return toast.error("Please enter a PO number");
    if (!formData.subTotal || parseFloat(formData.subTotal) <= 0) return toast.error("Please enter a valid subtotal");

    setLoading(true);
    try {
      let urls: string[] = [];
      if (attachments.length) {
        const fd = new FormData();
        attachments.forEach((f) => fd.append("files", f));
        const up = await fetch("/api/upload", { method: "POST", body: fd });
        if (up.ok) {
          const data = await up.json();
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
          clientId: selectedClient.value,
          referenceQuoteId: selectedQuotation?.value || null,
          subTotal: parseFloat(formData.subTotal),
          gst: parseFloat(formData.gst) || 0,
          grandTotal: parseFloat(formData.grandTotal),
          status: formData.status,
          attachments: urls,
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
        gst: "",
        grandTotal: "",
        status: "PENDING",
      });
      setSelectedClient(null);
      setSelectedQuotation(null);
      setAttachments([]);
    } catch (e: any) {
      toast.error(e.message || "Failed to create purchase order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6">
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
          <Select
            options={clientOptions}
            value={selectedClient}
            onChange={setSelectedClient}
            placeholder="Search and select client..."
            isClearable
            isSearchable
            styles={selectStyles}
            filterOption={(option, inputValue) => {
              if (!inputValue) return true;
              const search = inputValue.toLowerCase();
              const data = (option as { data: ClientOption }).data.client;
              return (
                data.clientName.toLowerCase().includes(search) ||
                (data.contactPerson?.toLowerCase().includes(search) ?? false) ||
                (data.email?.toLowerCase().includes(search) ?? false) ||
                (data.phone?.toLowerCase().includes(search) ?? false)
              );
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
          <label className="text-sm font-medium text-slate-600">GST (PKR)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.gst}
            onChange={(e) => handleInputChange("gst", e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
            placeholder="0.00"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-600">Grand Total (PKR)</label>
          <div className="w-full rounded-lg border border-slate-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 font-semibold">
            {formData.grandTotal || "0.00"}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-600">Status</label>
        <select
          value={formData.status}
          onChange={(e) => handleInputChange("status", e.target.value as any)}
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
        >
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="COMPLETED">Completed</option>
        </select>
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
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-slate-400" />
                  <div>
                    <span className="text-sm font-medium text-slate-700">{file.name}</span>
                    <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button type="button" onClick={() => removeAttachment(index)} className="text-red-500 hover:text-red-700 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-semibold transition-all ${
          loading
            ? "bg-blue-400 cursor-not-allowed text-white"
            : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white hover:scale-105 shadow-lg"
        }`}
      >
        {loading ? "Creating Purchase Order..." : (<><Plus className="w-5 h-5" /> Create Purchase Order</>)}
      </button>
    </form>
  );
}