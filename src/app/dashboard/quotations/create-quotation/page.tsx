"use client";
import type { Client } from "@/types/clients";
import Select from "react-select";
import { useEffect, useMemo, useState } from "react";
import {
  X,
  Info,
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Plus,
  Trash2,
  FileText,
  Calendar,
  User,
  Package,
  Save,
  RotateCcw,
} from "lucide-react";
import type { StylesConfig } from "react-select";
import toast from "react-hot-toast";

type Product = {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  description?: string | null;
  supplier?: string | null;
  location?: string | null;
  condition?: string | null;
  inStock: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type SelectedItem = {
  productId: string;
  name: string;
  // description can be edited per quotation; default from product
  description: string;
  unitPrice: number;
  quantity: number;
  unit: string;
  category?: string | null;
  // serial number assigned when item is added (1-based index)
  serial?: number;
};

const UNITS = ["Nos.", "No.", "Feet", "Mtr", "Roll"] as const;

const currency = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 0,
});

function pk(n: number) {
  return currency.format(n);
}

type ClientOption = {
  value: string;
  label: string;
  client: Client;
};

function getTodayISO(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

function genQuoteNo(prefix = "QTN") {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const s = Math.floor(Math.random() * 900 + 100);
  return `${prefix}-${y}${m}-${s}`;
}

export default function CreateQuotationPage() {
  const [quoteDate, setQuoteDate] = useState<string>(getTodayISO());
  const [quoteNo, setQuoteNo] = useState<string>(genQuoteNo());
  const [, setQuoteTo] = useState<string>("");
  const [validityDays, setValidityDays] = useState<number>(15);
  const [deliveryDays, setDeliveryDays] = useState<string>("");
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<ClientOption | null>(
    null,
  );

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [page, setPage] = useState<number>(1);
  const pageSize = 20;

  const [items, setItems] = useState<SelectedItem[]>([]);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);

  const [banner, setBanner] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  // Fetch products
  useEffect(() => {
    let alive = true;
    async function run() {
      setIsLoading(true);
      setLoadError(null);
      try {
        const res = await fetch("/api/products/create", { cache: "no-store" });
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`Failed to fetch products: ${res.status} ${txt}`);
        }
        const data = (await res.json()) as Product[];
        if (alive) setAllProducts(data);
      } catch (e: unknown) {
        if (alive)
          setLoadError(
            e instanceof Error ? e.message : "Failed to fetch products",
          );
      } finally {
        if (alive) setIsLoading(false);
      }
    }
    run();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    fetch("/api/clients")
      .then((res) => res.json())
      .then((data: Client[]) => setClients(data))
      .catch((err) => console.error("Failed to fetch clients", err));
  }, []);

  const clientOptions = useMemo((): ClientOption[] => {
    return clients.map((client) => ({
      value: client.id,
      label: `${client.clientName}${client.contactPerson ? ` - ${client.contactPerson}` : ""}`,
      client: client,
    }));
  }, [clients]);

  const selectStyles: StylesConfig<ClientOption, false> = {
    control: (provided) => ({
      ...provided,
      borderRadius: "0.75rem",
      borderColor: "#e2e8f0",
      backgroundColor: "#f8fafc",
      padding: "0.5rem",
      fontSize: "0.875rem",
      minHeight: "2.75rem",
      "&:hover": { borderColor: "#3b82f6" },
      "&:focus-within": {
        borderColor: "#2563eb",
        boxShadow: "0 0 0 2px rgba(59, 130, 246, 0.1)",
      },
    }),
    option: (provided, state) => ({
      ...provided,
      fontSize: "0.875rem",
      backgroundColor: state.isSelected
        ? "#2563eb"
        : state.isFocused
          ? "rgba(59, 130, 246, 0.1)"
          : "#ffffff",
      color: state.isSelected ? "#ffffff" : "#1f2937",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "#6b7280",
      fontSize: "0.875rem",
    }),
  };

  // Unique categories for drawer filter
  const categories = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach((p) => {
      if (p.category && p.category.trim()) set.add(p.category.trim());
    });
    return ["All", ...Array.from(set).sort()];
  }, [allProducts]);

  // Filter + search for drawer
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProducts.filter((p) => {
      const matchesCat =
        categoryFilter === "All" ||
        (p.category || "").toLowerCase() === categoryFilter.toLowerCase();
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.supplier || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q)
      );
    });
  }, [allProducts, search, categoryFilter]);

  // Pagination for drawer
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(() => {
    if (page > pageCount) setPage(Math.max(1, pageCount));
  }, [pageCount, page]);
  const pageSlice = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  // Add product to selected items
  function handleAddProduct(p: Product) {
    setItems((prev) => {
      const exist = prev.find((i) => i.productId === p.id);
      if (exist) {
        // preserve serial when just updating quantity
        return prev.map((i) =>
          i.productId === p.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          productId: p.id,
          name: p.name,
          description: p.description ?? "",
          unitPrice: Math.round(p.price) || 0,
          quantity: 1,
          unit: "Nos",
          serial: prev.length + 1,
        },
      ];
    });
    setBanner({ type: "success", text: `"${p.name}" added to quotation.` });
    setTimeout(() => setBanner(null), 1800);
  }

  // Remove item
  function handleRemoveItem(productId: string) {
    setItems(
      (prev) =>
        prev
          .filter((i) => i.productId !== productId)
          .map((i, idx) => ({ ...i, serial: idx + 1 })), // re-index serials after removal
    );
  }

  // Totals

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0),
    [items],
  );

  const discountAmount = useMemo(
    () => Math.round((subtotal * discountPercent) / 100),
    [subtotal, discountPercent],
  );

  const grandTotal = useMemo(
    () => subtotal - discountAmount,
    [subtotal, discountAmount],
  );

  // Save (real API)
  async function handleSaveQuotation() {
    try {
      setIsSaving(true);
      if (!selectedClient) {
        setBanner({
          type: "error",
          text: "Please select a client before saving.",
        });
        return;
      }
      if (!items.length) {
        setBanner({
          type: "error",
          text: "Please add at least one product to the quotation.",
        });
        return;
      }
      const quotationData = {
        quoteNo,
        quoteDate,
        clientId: selectedClient.value,
        quoteTo: selectedClient.client.clientName,
        validityDays,
        deliveryDays,
        discountPercent,
        subtotal,
        discountAmount,
        grandTotal,
        message: "",
        items: items.map((item, idx) => ({
          serial: item.serial ?? idx + 1,
          productId: item.productId,
          name: item.name,
          description: item.description,
          quantity: item.quantity,
          unit: item.unit,
          unitPrice: item.unitPrice,
          categories: item.category,
        })),
      };

      const response = await fetch("/api/create-quotation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(quotationData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to save quotation");
      }

      setBanner({
        type: "success",
        text: `Quotation ${quoteNo} saved successfully!`,
      });
      toast.success(`Quotation ${quoteNo} saved successfully!`);

      setTimeout(() => {
        setItems([]);
        setQuoteTo("");
        setQuoteNo(genQuoteNo());
        setBanner(null);
      }, 2000);
    } catch (e: unknown) {
      setBanner({
        type: "error",
        text: e instanceof Error ? e.message : "Failed to save quotation",
      });
      toast.error(e instanceof Error ? e.message : "Failed to save quotation");
      setTimeout(() => setBanner(null), 3000);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-full space-y-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl">
          <div className="relative z-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
                    <FileText className="h-8 w-8" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-balance">
                      Create New Quotation
                    </h1>
                    <p className="text-blue-100">
                      Build professional quotations with ease
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setShowDrawer(true)}
                  className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition-all hover:bg-blue-50 hover:scale-105 shadow-lg"
                >
                  <Package className="h-5 w-5" />
                  Select Products
                </button>
                <button
                  onClick={() => {
                    setQuoteNo(genQuoteNo());
                    setBanner({
                      type: "info",
                      text: "Generated a new quote number.",
                    });
                    setTimeout(() => setBanner(null), 1400);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-medium text-white transition-all hover:bg-white/10 backdrop-blur-sm"
                >
                  <RotateCcw className="h-5 w-5" />
                  New Quote No
                </button>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 backdrop-blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-indigo-400/20 backdrop-blur-3xl" />
        </div>

        {banner && (
          <div
            className={`flex items-center gap-3 rounded-xl px-6 py-4 shadow-sm border ${
              banner.type === "success"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : banner.type === "error"
                  ? "bg-red-50 text-red-800 border-red-200"
                  : "bg-blue-50 text-blue-800 border-blue-200"
            }`}
          >
            <Info className="h-5 w-5 shrink-0" />
            <span className="font-medium">{banner.text}</span>
          </div>
        )}

        <div className="rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-slate-800">
              Quotation Details
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Calendar className="h-4 w-4" />
                Date
              </label>
              <input
                type="date"
                value={quoteDate}
                onChange={(e) => setQuoteDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <FileText className="h-4 w-4" />
                Quotation No.
              </label>
              <input
                type="text"
                value={quoteNo}
                onChange={(e) => setQuoteNo(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <User className="h-4 w-4" />
                Quote To
              </label>
              <Select
                options={clientOptions}
                value={selectedClient}
                onChange={(option) => setSelectedClient(option)}
                placeholder="Search and select a client..."
                isClearable
                isSearchable
                styles={selectStyles}
                filterOption={(option, inputValue) => {
                  if (!inputValue) return true;
                  const searchTerm = inputValue.toLowerCase();
                  return (
                    option.data.client.clientName
                      .toLowerCase()
                      .includes(searchTerm) ||
                    (option.data.client.contactPerson
                      ?.toLowerCase()
                      .includes(searchTerm) ??
                      false) ||
                    (option.data.client.email
                      ?.toLowerCase()
                      .includes(searchTerm) ??
                      false) ||
                    (option.data.client.phone
                      ?.toLowerCase()
                      .includes(searchTerm) ??
                      false)
                  );
                }}
                noOptionsMessage={({ inputValue }) =>
                  inputValue
                    ? `No clients found matching "${inputValue}"`
                    : "No clients available"
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">
                Validity (Days)
              </label>
              <input
                type="number"
                min={1}
                value={validityDays}
                onChange={(e) => setValidityDays(Number(e.target.value || 0))}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">
                Discount (%)
              </label>
              <input
                type="number"
                min={0}
                value={discountPercent}
                onChange={(e) =>
                  setDiscountPercent(Number(e.target.value || 0))
                }
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">
                Delivery (Days)
              </label>
              <input
                type="text"
                value={deliveryDays}
                onChange={(e) => setDeliveryDays(e.target.value)}
                placeholder="Ready Stock"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white"
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white shadow-lg border border-slate-200 overflow-hidden">
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white/20 p-2 backdrop-blur-sm">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Selected Products</h2>
                <p className="text-sm text-blue-100">
                  {items.length} items selected
                </p>
              </div>
            </div>
            {items.length > 0 && (
              <div className="text-right">
                <p className="text-sm text-blue-100">Grand Total</p>
                <p className="text-xl font-bold">{pk(grandTotal)}</p>
              </div>
            )}
          </div>

          {items.length === 0 ? (
            <div className="px-8 py-16 text-center">
              <div className="flex flex-col items-center gap-4 text-slate-500">
                <div className="rounded-full bg-slate-100 p-6">
                  <Package className="h-12 w-12 opacity-60" />
                </div>
                <div>
                  <p className="text-xl font-semibold text-slate-700">
                    No products selected
                  </p>
                  <p className="text-sm mt-1">
                    Add products to start building your quotation
                  </p>
                </div>
                <button
                  onClick={() => setShowDrawer(true)}
                  className="mt-2 flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  Select Products
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
                    <tr>
                      <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-700">
                        S/N
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Product Details
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Quantity
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Unit
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Unit Price
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Total Amount
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {items.map((i) => (
                      <tr
                        key={i.productId}
                        className="group hover:bg-blue-50/30 transition-all duration-200"
                      >
                        <td className="px-6 py-5 text-center">
                          <span className="text-sm font-semibold text-slate-700">
                            {i.serial ?? items.indexOf(i) + 1}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-blue-100 p-2 group-hover:bg-blue-200 transition-colors">
                              <Package className="h-4 w-4 text-blue-600" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-slate-800 text-sm">
                                {i.name}
                              </p>
                              {/* editable description */}
                              <textarea
                                value={i.description}
                                onChange={(e) =>
                                  setItems((prev) =>
                                    prev.map((x) =>
                                      x.productId === i.productId
                                        ? { ...x, description: e.target.value }
                                        : x,
                                    ),
                                  )
                                }
                                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                placeholder="Add/modify description"
                              />
                              <p className="text-xs text-slate-500 mt-1">
                                Name: {i.name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() =>
                                setItems((prev) =>
                                  prev.map((x) =>
                                    x.productId === i.productId
                                      ? {
                                          ...x,
                                          quantity: Math.max(1, x.quantity - 1),
                                        }
                                      : x,
                                  ),
                                )
                              }
                              className="rounded-lg border border-slate-300 p-1 text-slate-600 hover:bg-slate-100 hover:border-slate-400 transition-all"
                            >
                              <svg
                                className="h-3 w-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M20 12H4"
                                />
                              </svg>
                            </button>
                            <input
                              type="number"
                              min={1}
                              value={i.quantity}
                              onChange={(e) =>
                                setItems((prev) =>
                                  prev.map((x) =>
                                    x.productId === i.productId
                                      ? {
                                          ...x,
                                          quantity: Math.max(
                                            1,
                                            Number(e.target.value || 1),
                                          ),
                                        }
                                      : x,
                                  ),
                                )
                              }
                              className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-2 text-center text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                            />
                            <button
                              onClick={() =>
                                setItems((prev) =>
                                  prev.map((x) =>
                                    x.productId === i.productId
                                      ? { ...x, quantity: x.quantity + 1 }
                                      : x,
                                  ),
                                )
                              }
                              className="rounded-lg border border-slate-300 p-1 text-slate-600 hover:bg-slate-100 hover:border-slate-400 transition-all"
                            >
                              <svg
                                className="h-3 w-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 4v16m8-8H4"
                                />
                              </svg>
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-center">
                          <select
                            value={i.unit}
                            onChange={(e) =>
                              setItems((prev) =>
                                prev.map((x) =>
                                  x.productId === i.productId
                                    ? { ...x, unit: e.target.value }
                                    : x,
                                ),
                              )
                            }
                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                          >
                            {UNITS.map((u) => (
                              <option key={u} value={u}>
                                {u}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <span className="text-xs text-slate-500">PKR</span>
                            <input
                              type="number"
                              min={0}
                              value={i.unitPrice}
                              onChange={(e) =>
                                setItems((prev) =>
                                  prev.map((x) =>
                                    x.productId === i.productId
                                      ? {
                                          ...x,
                                          unitPrice: Math.max(
                                            0,
                                            Number(e.target.value || 0),
                                          ),
                                        }
                                      : x,
                                  ),
                                )
                              }
                              className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 text-right text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                            />
                          </div>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <div className="text-right">
                            <p className="text-lg font-bold text-slate-800">
                              {pk(Math.round(i.quantity * i.unitPrice))}
                            </p>
                            <p className="text-xs text-slate-500">
                              {i.quantity} × {pk(i.unitPrice)}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-center">
                          <button
                            onClick={() => handleRemoveItem(i.productId)}
                            className="rounded-lg p-2 text-red-600 transition-all hover:bg-red-50 hover:text-red-700"
                            title="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="lg:hidden divide-y divide-slate-200">
                {items.map((i) => (
                  <div key={i.productId} className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className="rounded-lg bg-blue-100 p-2">
                          <Package className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-slate-800 text-sm">
                            {i.name}
                          </p>
                          <textarea
                            value={i.description}
                            onChange={(e) =>
                              setItems((prev) =>
                                prev.map((x) =>
                                  x.productId === i.productId
                                    ? { ...x, description: e.target.value }
                                    : x,
                                ),
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                            placeholder="Add/modify description"
                          />
                          <p className="text-xs text-slate-500 mt-1">
                            S/N: {i.serial ?? items.indexOf(i) + 1}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            ID: {i.productId}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-600 uppercase tracking-wider">
                          Quantity
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setItems((prev) =>
                                prev.map((x) =>
                                  x.productId === i.productId
                                    ? {
                                        ...x,
                                        quantity: Math.max(1, x.quantity - 1),
                                      }
                                    : x,
                                ),
                              )
                            }
                            className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-100"
                          >
                            <svg
                              className="h-3 w-3"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M20 12H4"
                              />
                            </svg>
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={i.quantity}
                            onChange={(e) =>
                              setItems((prev) =>
                                prev.map((x) =>
                                  x.productId === i.productId
                                    ? {
                                        ...x,
                                        quantity: Math.max(
                                          1,
                                          Number(e.target.value || 1),
                                        ),
                                      }
                                    : x,
                                ),
                              )
                            }
                            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                          />
                          <button
                            onClick={() =>
                              setItems((prev) =>
                                prev.map((x) =>
                                  x.productId === i.productId
                                    ? { ...x, quantity: x.quantity + 1 }
                                    : x,
                                ),
                              )
                            }
                            className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-100"
                          >
                            <svg
                              className="h-3 w-3"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-600 uppercase tracking-wider">
                          Unit
                        </label>
                        <select
                          value={i.unit}
                          onChange={(e) =>
                            setItems((prev) =>
                              prev.map((x) =>
                                x.productId === i.productId
                                  ? { ...x, unit: e.target.value }
                                  : x,
                              ),
                            )
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        >
                          {UNITS.map((u) => (
                            <option key={u} value={u}>
                              {u}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-600 uppercase tracking-wider">
                          Unit Price (PKR)
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={i.unitPrice}
                          onChange={(e) =>
                            setItems((prev) =>
                              prev.map((x) =>
                                x.productId === i.productId
                                  ? {
                                      ...x,
                                      unitPrice: Math.max(
                                        0,
                                        Number(e.target.value || 0),
                                      ),
                                    }
                                  : x,
                              ),
                            )
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-600 uppercase tracking-wider">
                          Total Amount
                        </label>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                          <p className="text-lg font-bold text-slate-800">
                            {pk(Math.round(i.quantity * i.unitPrice))}
                          </p>
                          <p className="text-xs text-slate-500">
                            {i.quantity} × {pk(i.unitPrice)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t bg-gradient-to-r from-slate-50 to-blue-50 px-8 py-6">
                <div className="flex justify-end">
                  <div className="w-full max-w-md space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-slate-600">
                        <span className="font-medium">
                          Subtotal ({items.length} items)
                        </span>
                        <span className="text-lg font-semibold">
                          {pk(subtotal)}
                        </span>
                      </div>
                      {discountPercent > 0 && (
                        <div className="flex items-center justify-between text-slate-600">
                          <span className="font-medium">
                            Discount ({discountPercent}%)
                          </span>
                          <span className="text-lg font-semibold text-green-600">
                            -{pk(discountAmount)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="border-t border-slate-300 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-slate-800">
                          Grand Total
                        </span>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-blue-600">
                            {pk(grandTotal)}
                          </span>
                          <p className="text-xs text-slate-500 mt-1">
                            PKR (Pakistani Rupees)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
          <button
            onClick={() => {
              setItems([]);
              setBanner({ type: "info", text: "Cleared selected items." });
              setTimeout(() => setBanner(null), 1200);
            }}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-medium text-slate-600 transition-all hover:bg-slate-50"
          >
            <Trash2 className="h-4 w-4" />
            Clear Items
          </button>
          <button
            onClick={handleSaveQuotation}
            disabled={isSaving}
            className={`flex items-center justify-center gap-2 rounded-xl px-8 py-3 font-semibold transition-all ${
              isSaving
                ? "bg-blue-400 cursor-not-allowed text-white"
                : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white hover:scale-105 shadow-lg"
            }`}
          >
            {isSaving ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Quotation
              </>
            )}
          </button>
        </div>
      </div>

      {showDrawer && (
        <div className="fixed inset-0 z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setShowDrawer(false)}
          />

          {/* Drawer */}
          <div className="absolute right-0 top-0 h-full w-full bg-white shadow-2xl sm:w-[620px] lg:w-[820px] border-l border-slate-200">
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="px-8 py-6 border-b border-slate-200 bg-white">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      Available Products
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {filtered.length} products available
                    </p>
                  </div>

                  <button
                    onClick={() => setShowDrawer(false)}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 transition"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Controls */}
              <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/60">
                <div className="flex flex-col gap-4 md:flex-row md:items-center">
                  {/* Search */}
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition"
                    />
                  </div>

                  {/* Category Filter */}
                  <select
                    value={categoryFilter}
                    onChange={(e) => {
                      setCategoryFilter(e.target.value);
                      setPage(1);
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none md:w-52"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-8 py-6">
                {isLoading ? (
                  <div className="flex h-64 items-center justify-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600" />
                  </div>
                ) : loadError ? (
                  <div className="flex h-64 items-center justify-center text-center">
                    <div>
                      <p className="font-medium text-red-600">
                        Error loading products
                      </p>
                      <p className="text-sm text-slate-500">{loadError}</p>
                    </div>
                  </div>
                ) : pageSlice.length === 0 ? (
                  <div className="flex h-64 items-center justify-center text-center text-slate-500">
                    <div>
                      <Package className="mx-auto h-12 w-12 opacity-40" />
                      <p className="mt-4 font-medium">No products found</p>
                      <p className="text-sm">
                        Adjust filters or search keyword
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pageSlice.map((p) => (
                      <div
                        key={p.id}
                        className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-6">
                          {/* Left */}
                          <div className="min-w-0 flex-1">
                            <h4 className="text-base font-semibold text-slate-900">
                              {p.name}
                            </h4>

                            <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                              {p.description?.trim() ||
                                "No description available"}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2 text-xs">
                              <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                                {p.category || "Uncategorized"}
                              </span>

                              <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                                {p.supplier || "Unknown supplier"}
                              </span>

                              <span
                                className={`rounded-full px-3 py-1 font-medium ${
                                  p.inStock
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-red-50 text-red-600"
                                }`}
                              >
                                {p.inStock ? "In Stock" : "Out of Stock"}
                              </span>
                            </div>
                          </div>

                          {/* Right */}
                          <div className="text-right shrink-0">
                            <p className="text-xs uppercase tracking-wide text-slate-400">
                              Price
                            </p>
                            <p className="mt-1 text-lg font-semibold text-slate-900">
                              {pk(Math.round(p.price || 0))}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex gap-3">
                          <button
                            onClick={() => handleAddProduct(p)}
                            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                          >
                            Add to Quote
                          </button>

                          <button
                            onClick={() => setViewProduct(p)}
                            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-8 py-4">
                <p className="text-sm text-slate-500">
                  Page {page} of {pageCount} • {filtered.length} items
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                    disabled={page >= pageCount}
                    className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {viewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white/20 p-2 backdrop-blur-sm">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">Product Details</h3>
              </div>
              <button
                onClick={() => setViewProduct(null)}
                className="rounded-lg p-2 transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid gap-4">
                <DetailRow label="Name" value={viewProduct.name} />
                <DetailRow
                  label="Category"
                  value={viewProduct.category || "—"}
                />
                <DetailRow
                  label="Supplier"
                  value={viewProduct.supplier || "—"}
                />
                <DetailRow
                  label="Location"
                  value={viewProduct.location || "—"}
                />
                <DetailRow
                  label="Condition"
                  value={viewProduct.condition || "—"}
                />
                <DetailRow
                  label="Stock Status"
                  value={viewProduct.inStock ? "✓ In Stock" : "✗ Out of Stock"}
                />
                <DetailRow
                  label="Price"
                  value={pk(Math.round(viewProduct.price || 0))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Description
                </label>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 min-h-[80px]">
                  {viewProduct.description || "No description available"}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t bg-slate-50 px-6 py-4">
              <button
                onClick={() => setViewProduct(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 font-medium transition-colors hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleAddProduct(viewProduct);
                  setViewProduct(null);
                }}
                className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
              >
                Add to Quotation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-3 gap-4 py-2">
      <dt className="text-sm font-medium text-slate-600">{label}</dt>
      <dd className="col-span-2 text-sm text-slate-800 font-medium">{value}</dd>
    </div>
  );
}
