"use client";

import { useState, useEffect, useMemo } from "react";
import { Quotation, QuotationItem } from "@/types/quotation";
import toast from "react-hot-toast";
import {
  Plus, Package, X, Search, ChevronLeft, ChevronRight,
  Trash2, Truck, Calendar, Hash, Percent, User,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  description?: string | null;
  supplier?: string | null;
  location?: string | null;
  condition?: string | null;
  inStock: boolean;
}

import { calculateQuotationTotals } from "@/app/utils/quotationCalculations";

interface EditQuotationModalProps {
  quotation: Quotation;
  onClose: () => void;
  onUpdate: (quotation: Quotation) => void;
}

export default function EditQuotationModal({
  quotation,
  onClose,
  onUpdate,
}: EditQuotationModalProps) {
  const [editQuotation, setEditQuotation] = useState<Quotation>(quotation);
  const [isSaving, setIsSaving] = useState(false);

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [productLoadError, setProductLoadError] = useState<string | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [search, setSearch] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [page, setPage] = useState<number>(1);
  const pageSize = 20;

  useEffect(() => {
    let alive = true;
    async function run() {
      setIsLoadingProducts(true);
      setProductLoadError(null);
      try {
        const res = await fetch("/api/products/create", { cache: "no-store" });
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`Failed to load products: ${res.status} ${txt}`);
        }
        const data = (await res.json()) as Product[];
        if (alive) setAllProducts(data);
      } catch (e: unknown) {
        if (alive)
          setProductLoadError(e instanceof Error ? e.message : "Failed to load products");
      } finally {
        if (alive) setIsLoadingProducts(false);
      }
    }
    run();
    return () => { alive = false; };
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach((p) => {
      if (p.category && p.category.trim()) set.add(p.category.trim());
    });
    return ["All", ...Array.from(set).sort()];
  }, [allProducts]);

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

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(() => {
    if (page > pageCount) setPage(Math.max(1, pageCount));
  }, [pageCount, page]);

  const pageSlice = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const handleAddProduct = (p: Product) => {
    setEditQuotation((prev) => {
      const exist = prev.items.find((i) => i.productId === p.id);
      if (exist) {
        const updated = prev.items.map((i) =>
          i.productId === p.id
            ? { ...i, quantity: i.quantity + 1, totalPrice: (i.quantity + 1) * i.unitPrice }
            : i
        );
        return { ...prev, items: updated };
      }
      const newItem: QuotationItem = {
        id: "",
        productId: p.id,
        name: p.name,
        description: p.description ?? "",
        quantity: 1,
        unit: "Nos",
        unitPrice: Math.round(p.price) || 0,
        totalPrice: Math.round(p.price) || 0,
      };
      return { ...prev, items: [...prev.items, newItem] };
    });
    toast.success(`"${p.name}" added`);
    setShowDrawer(false);
  };

  useEffect(() => {
    const { subtotal, discountAmount, grandTotal } = calculateQuotationTotals(
      editQuotation.items,
      editQuotation.discountPercent || 0
    );
    setEditQuotation((prev) => ({ ...prev, subtotal, discountAmount, grandTotal }));
  }, [editQuotation.items, editQuotation.discountPercent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      await onUpdate(editQuotation);
      toast.success("Quotation updated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update quotation.");
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => { setEditQuotation(quotation); }, [quotation]);

  const updateItem = <K extends keyof QuotationItem>(
    index: number,
    field: K,
    value: QuotationItem[K]
  ) => {
    const updatedItems = [...editQuotation.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    if (field === "quantity" || field === "unitPrice") {
      updatedItems[index].totalPrice =
        updatedItems[index].quantity * updatedItems[index].unitPrice;
    }
    setEditQuotation((prev) => ({ ...prev, items: updatedItems }));
  };

  /**
   * Attempts to delete the given quotation item on the server.
   * Returns the parsed JSON response if successful or null if any
   * error occurred.  We avoid throwing so callers can use simple
   * logic and prevent unhandled promise rejections.
   */
  const deleteQuotationItem = async (itemId: string) => {
    const res = await fetch(`/api/quotation-item/${itemId}`, { method: "DELETE" });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.warn("deleteQuotationItem failed", res.status, text);
      return null;
    }
    return res.json();
  };

  const removeItem = async (index: number) => {
    const item = editQuotation.items[index];

    // optimistically update local state
    const updatedItems = editQuotation.items.filter((_, i) => i !== index);
    setEditQuotation((prev) => ({ ...prev, items: updatedItems }));

    if (!item.id) {
      return;
    }

    const resp = await deleteQuotationItem(item.id);
    if (resp === null) {
      toast.error("Unable to delete item on server; please refresh or try again.");
    }
  };

  useEffect(() => {
    const areas = document.querySelectorAll<HTMLTextAreaElement>("textarea.auto-resize");
    areas.forEach((a) => {
      a.style.height = "auto";
      a.style.height = a.scrollHeight + "px";
    });
  }, [editQuotation.items]);

  const inputCls =
    "w-full h-9 px-3 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:bg-white placeholder:text-slate-400";

  const labelCls =
    "flex items-center gap-1.5 text-[11px] font-medium text-slate-500 mb-1.5";

  const cellInputCls =
    "w-full text-sm text-slate-700 bg-transparent border-none outline-none px-1.5 py-1 rounded-md focus:bg-indigo-50/60 transition-colors";

  return (
    <>
      {/* MODAL OVERLAY */}
      <div
        className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-6xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl ring-1 ring-slate-900/5 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >

          {/* HEADER */}
          <div className="flex items-center justify-between px-7 py-5 border-b border-slate-100 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 tracking-tight">Edit Quotation</p>
                <p className="text-xs text-slate-400 mt-0.5">{editQuotation.quoteNo || "—"}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition"
            >
              <X size={14} />
            </button>
          </div>

          {/* BODY */}
          <div className="overflow-y-auto flex-1 px-7 py-6">
            <form id="eq-form" onSubmit={handleSubmit}>

              <p className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400 mb-3">
                Quotation Details
              </p>

              <div className="grid grid-cols-2 gap-x-5 gap-y-4 mb-6">
                <div>
                  <label className={labelCls}><Hash size={11} /> Quote No</label>
                  <input className={inputCls} type="text" value={editQuotation.quoteNo}
                    onChange={(e) => setEditQuotation({ ...editQuotation, quoteNo: e.target.value })} />
                </div>

                <div>
                  <label className={labelCls}><User size={11} /> Client</label>
                  <input className={inputCls} type="text" value={editQuotation.quoteTo}
                    onChange={(e) => setEditQuotation({ ...editQuotation, quoteTo: e.target.value })} />
                </div>

                <div>
                  <label className={labelCls}><Calendar size={11} /> Quote Date</label>
                  <input className={inputCls} type="date"
                    value={new Date(editQuotation.quoteDate).toISOString().split("T")[0]}
                    onChange={(e) => setEditQuotation({ ...editQuotation, quoteDate: e.target.value })} />
                </div>

                <div>
                  <label className={labelCls}><Calendar size={11} /> Validity (days)</label>
                  <input className={inputCls} type="number" value={editQuotation.validityDays || 0}
                    onChange={(e) => setEditQuotation({ ...editQuotation, validityDays: Number(e.target.value) })} />
                </div>

                <div>
                  <label className={labelCls}><Truck size={11} /> Delivery Time</label>
                  <input className={inputCls} type="text" value={editQuotation.deliveryDays || ""}
                    onChange={(e) => setEditQuotation({ ...editQuotation, deliveryDays: e.target.value })} />
                </div>

                <div>
                  <label className={labelCls}><Percent size={11} /> Discount %</label>
                  <input className={inputCls} type="number" step="0.01" value={editQuotation.discountPercent ?? 0}
                    onChange={(e) => setEditQuotation({ ...editQuotation, discountPercent: Number(e.target.value) })} />
                </div>

                <div className="col-span-2">
                  <label className={labelCls}>Status</label>
                  <select className={`${inputCls} cursor-pointer`} value={editQuotation.status}
                    onChange={(e) => setEditQuotation({ ...editQuotation, status: e.target.value })}>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div className="h-px bg-slate-100 mb-5" />

              {/* Items header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <p className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400">Line Items</p>
                  <span className="text-[11px] font-medium text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">
                    {editQuotation.items.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDrawer(true)}
                  className="flex items-center gap-1.5 h-8 px-3.5 text-xs font-medium text-white bg-blue-600 border border-blue-600 rounded-lg hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 transition"
                >
                  <Plus size={12} className="text-white" />
                  Add Product
                </button>
              </div>

              {/* Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden mb-4">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="py-2.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-center w-10">#</th>
                      <th className="py-2.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-left">Description</th>
                      <th className="py-2.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-left w-20">Unit</th>
                      <th className="py-2.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-left w-20">Qty</th>
                      <th className="py-2.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-left w-28">Unit Price</th>
                      <th className="py-2.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-right w-28">Total</th>
                      <th className="py-2.5 px-3 w-12" />
                    </tr>
                  </thead>
                  <tbody>
                    {editQuotation.items.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center">
                          <Package size={22} className="mx-auto mb-2 text-slate-300" />
                          <p className="text-xs text-slate-400">No items added yet</p>
                        </td>
                      </tr>
                    ) : (
                      editQuotation.items.map((item, idx) => (
                        <tr key={item.id || idx} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/60 transition-colors align-top">
                          <td className="py-2 px-3 text-center text-xs text-slate-400 font-medium pt-3">{idx + 1}</td>
                          <td className="py-2 px-3">
                            <textarea
                              className="auto-resize w-full text-sm text-slate-700 bg-transparent border-none outline-none resize-none overflow-hidden leading-relaxed px-1.5 py-1 rounded-md focus:bg-indigo-50/60 transition-colors"
                              rows={1}
                              value={item.description || ""}
                              onChange={(e) => updateItem(idx, "description", e.target.value)}
                              onInput={(e) => {
                                const t = e.currentTarget;
                                t.style.height = "auto";
                                t.style.height = t.scrollHeight + "px";
                              }}
                            />
                          </td>
                          <td className="py-2 px-3">
                            <input type="text" className={cellInputCls} value={item.unit}
                              onChange={(e) => updateItem(idx, "unit", e.target.value)} />
                          </td>
                          <td className="py-2 px-3">
                            <input type="number" className={cellInputCls} value={item.quantity}
                              onChange={(e) => updateItem(idx, "quantity", Number(e.target.value))} />
                          </td>
                          <td className="py-2 px-3">
                            <input type="number" step="0.01" className={cellInputCls} value={item.unitPrice}
                              onChange={(e) => updateItem(idx, "unitPrice", Number(e.target.value))} />
                          </td>
                          <td className="py-2 px-3 text-right text-sm font-medium text-slate-700 tabular-nums pt-3">
                            {item.totalPrice.toLocaleString("en-PK", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-2 px-3 text-center pt-2.5">
                            <button type="button" onClick={() => removeItem(idx)}
                              className="w-7 h-7 flex items-center justify-center mx-auto rounded-lg border border-red-100 bg-red-50 text-red-400 hover:bg-red-100 hover:border-red-200 hover:text-red-600 transition">
                              <Trash2 size={12} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100">
                  <span className="text-xs text-slate-500">Subtotal</span>
                  <span className="text-sm font-medium text-slate-700 tabular-nums">
                    PKR {(editQuotation.subtotal || 0).toLocaleString("en-PK", { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100">
                  <span className="text-xs text-slate-500">Discount ({editQuotation.discountPercent ?? 0}%)</span>
                  <span className="text-sm font-medium text-red-500 tabular-nums">
                    − PKR {(editQuotation.discountAmount || 0).toLocaleString("en-PK", { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 bg-slate-50">
                  <span className="text-sm font-semibold text-slate-700">Grand Total</span>
                  <span className="text-base font-bold text-slate-900 tabular-nums">
                    PKR {(editQuotation.grandTotal || 0).toLocaleString("en-PK", { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

            </form>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-end gap-2.5 px-7 py-4 border-t border-slate-100 shrink-0 bg-white">
            <button type="button" onClick={onClose}
              className="h-9 px-4 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-800 transition">
              Cancel
            </button>
            <button type="submit" form="eq-form" disabled={isSaving}
              className="h-9 px-5 flex items-center gap-2 text-sm font-medium text-white bg-slate-800 rounded-lg hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition">
              {isSaving ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Saving…
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                    <polyline points="17 21 17 13 7 13 7 21" />
                    <polyline points="7 3 7 8 15 8" />
                  </svg>
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* PRODUCT DRAWER — original, untouched */}
      {showDrawer && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDrawer(false)} />
          <div className="absolute right-0 top-0 h-full w-full bg-white shadow-2xl sm:w-[500px] lg:w-[700px] overflow-hidden">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b bg-blue-600 px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5" />
                  <div>
                    <h3 className="text-lg font-semibold">Select Product</h3>
                    <p className="text-sm text-blue-100">{filtered.length} products available</p>
                  </div>
                </div>
                <button onClick={() => setShowDrawer(false)} className="rounded-lg p-2 transition-colors hover:bg-white/10">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="border-b bg-slate-50 p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input type="text" placeholder="Search products..." value={search}
                      onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                      className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100" />
                  </div>
                  <select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 lg:w-48">
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {isLoadingProducts ? (
                  <div className="flex h-64 items-center justify-center">
                    <div className="text-center">
                      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
                      <p className="mt-4 text-slate-600">Loading products...</p>
                    </div>
                  </div>
                ) : productLoadError ? (
                  <div className="flex h-64 items-center justify-center">
                    <div className="text-center text-red-600">
                      <p className="font-medium">Error loading products</p>
                      <p className="text-sm">{productLoadError}</p>
                    </div>
                  </div>
                ) : pageSlice.length === 0 ? (
                  <div className="flex h-64 items-center justify-center">
                    <div className="text-center text-slate-500">
                      <Package className="mx-auto h-12 w-12 opacity-50" />
                      <p className="mt-4 font-medium">No products found</p>
                      <p className="text-sm">Try adjusting your search or filters</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {pageSlice.map((p) => (
                      <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-200">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-slate-800 text-balance">{p.name}</h4>
                            <p className="mt-2 text-sm text-slate-600 text-pretty">{p.description?.trim() || "No description available"}</p>
                            <div className="mt-3 flex flex-wrap gap-2 text-xs">
                              <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-600">{p.category || "Uncategorized"}</span>
                              <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-600">{p.supplier || "Unknown supplier"}</span>
                              <span className={`rounded-full px-2 py-1 ${p.inStock ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                                {p.inStock ? "In stock" : "Out of stock"}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-slate-500">Price</p>
                            <p className="text-lg font-bold text-blue-600">PKR {Math.round(p.price || 0)}</p>
                          </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button onClick={() => handleAddProduct(p)}
                            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-blue-700">
                            <Plus className="h-4 w-4" />
                            Add to Quote
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t bg-slate-50 px-6 py-4">
                <p className="text-sm text-slate-600">Page {page} of {pageCount} • {filtered.length} total items</p>
                <div className="flex gap-2">
                  <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}
                    className="rounded-lg border border-slate-300 p-2 transition-colors hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button onClick={() => setPage((p) => Math.min(pageCount, p + 1))} disabled={page >= pageCount}
                    className="rounded-lg border border-slate-300 p-2 transition-colors hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}