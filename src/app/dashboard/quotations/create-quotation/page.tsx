"use client";
import { Client } from "@/types/clients";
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
} from "lucide-react";
import { StylesConfig } from "react-select";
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
  description?: string | null; // store description so we can show it
  unitPrice: number;
  quantity: number;
  unit: string; // e.g., "Nos", "Kg", "Litre", "Box"
};
// type OptionType = { value: string; label: string };

const UNITS = ["Nos", "Kg", "Litre", "Box", "Pack"] as const;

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

function todayISO() {
  const d = new Date();
  const tzOff = d.getTimezoneOffset();
  const local = new Date(d.getTime() - tzOff * 60000);
  return local.toISOString().slice(0, 10); // yyyy-mm-dd
}

function genQuoteNo(prefix = "QTN") {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const s = Math.floor(Math.random() * 900 + 100); // 3-digit
  return `${prefix}-${y}${m}-${s}`;
}

export default function CreateQuotationPage() {
  // ---- Meta
  const [quoteDate, setQuoteDate] = useState<string>(todayISO());
  const [quoteNo, setQuoteNo] = useState<string>(genQuoteNo());
  const [, setQuoteTo] = useState<string>("");
  const [validityDays, setValidityDays] = useState<number>(15);
  const [deliveryDays, setDeliveryDays] = useState<string>("Ready Stock");
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<ClientOption | null>(
    null
  );
  // ---- Products
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // ---- Drawer
  const [showDrawer, setShowDrawer] = useState<boolean>(false);

  // ---- Filters / search / pagination (used in the drawer)
  const [search, setSearch] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [page, setPage] = useState<number>(1);
  const pageSize = 10;

  // ---- Selected quotation items
  const [items, setItems] = useState<SelectedItem[]>([]);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // ---- View modal
  const [viewProduct, setViewProduct] = useState<Product | null>(null);

  // ---- Banner/Toast-like messages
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
        // Adjust endpoint if your list route differs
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
            e instanceof Error ? e.message : "Failed to fetch products"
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
  // If your options are just { value: string; label: string }
  const clientOptions = useMemo((): ClientOption[] => {
    return clients.map((client) => ({
      value: client.id,
      label: `${client.clientName}${
        client.contactPerson ? ` - ${client.contactPerson}` : ""
      }`,
      client: client,
    }));
  }, [clients]);

  const selectStyles: StylesConfig<ClientOption, false> = {
    control: (provided) => ({
      ...provided,
      borderRadius: "0.5rem",
      borderColor: "#d1d5db",
      padding: "0.25rem",
      fontSize: "0.875rem",
      "&:hover": { borderColor: "#9ca3af" },
    }),
    option: (provided, state) => ({
      ...provided,
      fontSize: "0.875rem",
      backgroundColor: state.isSelected
        ? "#2563eb"
        : state.isFocused
        ? "#eff6ff"
        : "white",
      color: state.isSelected ? "white" : "#374151",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "#9ca3af",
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
        return prev.map((i) =>
          i.productId === p.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: p.id,
          name: p.name,
          description: p.description ?? null, // store description
          unitPrice: Math.round(p.price) || 0,
          quantity: 1,
          unit: "Nos",
        },
      ];
    });
    setBanner({ type: "success", text: `"${p.name}" added to quotation.` });
    setTimeout(() => setBanner(null), 1800);
  }

  // Remove item
  function handleRemoveItem(productId: string) {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }

  // Totals

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0),
    [items]
  );

  const discountAmount = useMemo(
    () => Math.round((subtotal * discountPercent) / 100),
    [subtotal, discountPercent]
  );

  const grandTotal = useMemo(
    () => subtotal - discountAmount,
    [subtotal, discountAmount]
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
        discountPercent, // Assuming no discount for now
        subtotal,
        discountAmount,
        grandTotal,
        message: "", // You can add a message field to the form if needed
        items: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          description: item.description,
          quantity: item.quantity,
          unit: item.unit,
          unitPrice: item.unitPrice,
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

      // Reset form after successful save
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
    <div className=" space-y-6 bg-white overflow-auto rounded-lg shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-primaryBlue text-white rounded-t-lg">
        <h1 className="text-2xl font-bold ">Create Quotation</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDrawer(true)}
            className="text-sm px-3 py-2 rounded-md bg-white text-primaryBlue hover:bg-secondaryBlue"
          >
            + Select Products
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
            className="text-sm px-3 py-2 rounded-md border hover:bg-white hover:text-primaryBlue transition"
          >
            New Quote No
          </button>
        </div>
      </div>

      {/* Banner */}
      {banner && (
        <div
          className={`flex items-center gap-2 rounded-lg px-4 py-3 ${
            banner.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : banner.type === "error"
              ? "bg-red-50 text-red-800 border border-red-200"
              : "bg-blue-50 text-blue-800 border border-blue-200"
          }`}
        >
          <Info className="h-4 w-4" />
          <span>{banner.text}</span>
        </div>
      )}

      {/* Meta */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-xl shadow p-6">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Date</label>
          <input
            type="date"
            value={quoteDate}
            onChange={(e) => setQuoteDate(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Quotation No.
          </label>
          <input
            type="text"
            value={quoteNo}
            onChange={(e) => setQuoteNo(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">Quote To</label>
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
                (option.data.client.email?.toLowerCase().includes(searchTerm) ??
                  false) ||
                (option.data.client.phone?.toLowerCase().includes(searchTerm) ??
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

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Validity (Days)
          </label>
          <input
            type="number"
            min={1}
            value={validityDays}
            onChange={(e) => setValidityDays(Number(e.target.value || 0))}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Discount (%)
          </label>
          <input
            type="number"
            min={0}
            value={discountPercent}
            onChange={(e) => setDiscountPercent(Number(e.target.value || 0))}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Delivery (Days)
          </label>
          <input
            type="string"
            min={1}
            value={deliveryDays}
            onChange={(e) =>
              setDeliveryDays(String(e.target.value || "Ready Stock"))
            }
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
      </div>

      {/* Selected Products (single panel) */}
      <div className="bg-white rounded-xl shadow border flex flex-col m-6">
        <div className="flex items-center justify-between px-4 py-3 border-b bg-blue-600 text-white rounded-t-xl">
          <h2 className="font-semibold">Selected Products</h2>
          <span className="text-xs opacity-90">{items.length} selected</span>
        </div>

        <div className="overflow-auto">
          <table className="min-w-full">
            <thead className="bg-blue-50">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-600 px-4 py-2">
                  Description
                </th>
                <th className="text-center text-xs font-semibold text-gray-600 px-4 py-2">
                  Qty
                </th>
                <th className="text-center text-xs font-semibold text-gray-600 px-4 py-2">
                  Unit
                </th>
                <th className="text-right text-xs font-semibold text-gray-600 px-4 py-2">
                  Unit Price (PKR)
                </th>
                <th className="text-right text-xs font-semibold text-gray-600 px-4 py-2">
                  Total
                </th>
                <th className="text-center text-xs font-semibold text-gray-600 px-4 py-2">
                  Remove
                </th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No items added yet. Click “Select Products”.
                  </td>
                </tr>
              ) : (
                items.map((i, idx) => (
                  <tr
                    key={i.productId}
                    className={idx % 2 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-4 py-2 text-sm text-gray-800 whitespace-">
                      {i.description?.trim() ? i.description : i.name}
                    </td>
                    <td className="px-4 py-2 text-center">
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
                                      Number(e.target.value || 1)
                                    ),
                                  }
                                : x
                            )
                          )
                        }
                        className="w-20 border rounded-lg px-2 py-1 text-center"
                      />
                    </td>
                    <td className="px-4 py-2 text-center">
                      <select
                        value={i.unit}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((x) =>
                              x.productId === i.productId
                                ? { ...x, unit: e.target.value }
                                : x
                            )
                          )
                        }
                        className="border rounded-lg px-2 py-1"
                      >
                        {UNITS.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-2 text-right">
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
                                      Number(e.target.value || 0)
                                    ),
                                  }
                                : x
                            )
                          )
                        }
                        className="w-28 border rounded-lg px-2 py-1 text-right"
                      />
                    </td>
                    <td className="px-4 py-2 text-right text-sm text-gray-800">
                      {pk(Math.round(i.quantity * i.unitPrice))}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        onClick={() => handleRemoveItem(i.productId)}
                        className="p-2 rounded-md text-red-600 hover:bg-red-50"
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-auto px-4 py-3 border-t space-y-2 bg-gray-50 rounded-b-xl">
          <div className="flex items-center justify-between text-sm text-gray-700">
            <span>Subtotal</span>
            <span>{pk(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-700">
            <span>Discount ({discountPercent}%)</span>
            <span>{pk(discountAmount)}</span>
          </div>
          <div className="flex items-center justify-between font-semibold text-gray-900">
            <span>Grand Total</span>
            <span>{pk(grandTotal)}</span>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-3 p-6">
        <button
          onClick={() => {
            setItems([]);
            setBanner({ type: "info", text: "Cleared selected items." });
            setTimeout(() => setBanner(null), 1200);
          }}
          className="px-4 py-2 rounded-lg border hover:bg-gray-50"
        >
          Clear Items
        </button>
        <button
          onClick={handleSaveQuotation}
          disabled={isSaving}
          className={`px-5 py-2 rounded-lg font-medium transition ${
            isSaving
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {isSaving ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="w-4 h-4 animate-spin"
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
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
              Saving...
            </span>
          ) : (
            "Save Quotation"
          )}
        </button>
      </div>

      {/* DRAWER: Available Products */}
      {showDrawer && (
        <div className="fixed inset-0 z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowDrawer(false)}
          />

          {/* Panel */}
          <div className="absolute right-0 top-0 h-full w-full sm:w-[560px] md:w-[720px] lg:w-[840px] bg-white shadow-2xl overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b bg-white">
              <div className="font-semibold text-lg">Available Products</div>
              <button
                onClick={() => setShowDrawer(false)}
                className="p-2 rounded hover:bg-gray-100"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Controls */}
            <div className="p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:w-2/3">
                <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, category, supplier, description…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full border rounded-lg pl-9 pr-3 py-2"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPage(1);
                }}
                className="border rounded-lg px-3 py-2 w-full md:w-1/3"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Drawer List */}
            <div className="px-4 pb-4 space-y-4">
              {isLoading ? (
                <div className="text-center text-gray-500 py-10">
                  Loading products…
                </div>
              ) : loadError ? (
                <div className="text-center text-red-600 py-10">
                  {loadError}
                </div>
              ) : pageSlice.length === 0 ? (
                <div className="text-center text-gray-500 py-10">
                  No products found.
                </div>
              ) : (
                pageSlice.map((p) => (
                  <div
                    key={p.id}
                    className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900">
                          {p.name}
                        </div>
                        <div className="text-sm text-gray-700 mt-1">
                          {p.description?.trim() || "No description available."}
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          {p.category || "Uncategorized"} •{" "}
                          {p.supplier || "Unknown supplier"} •{" "}
                          {p.inStock ? "In stock" : "Out of stock"}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-sm text-gray-600">Price</div>
                        <div className="font-semibold">
                          {pk(Math.round(p.price || 0))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                      <button
                        onClick={() => handleAddProduct(p)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 flex items-center gap-1"
                        title="Add to quotation"
                      >
                        <Plus className="h-4 w-4" /> Add
                      </button>
                      <button
                        onClick={() => setViewProduct(p)}
                        className="px-3 py-1.5 rounded-lg border text-sm hover:bg-gray-50 flex items-center gap-1"
                        title="See details"
                      >
                        <Eye className="h-4 w-4" /> See
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t bg-white sticky bottom-0">
              <div className="text-sm text-gray-600">
                Page {page} of {pageCount} • {filtered.length} items
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="p-2 rounded-md border hover:bg-gray-50 disabled:opacity-50"
                  title="Prev"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  disabled={page >= pageCount}
                  className="p-2 rounded-md border hover:bg-gray-50 disabled:opacity-50"
                  title="Next"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Product Modal */}
      {viewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-blue-600 text-white">
              <h3 className="font-semibold">Product Details</h3>
              <button
                onClick={() => setViewProduct(null)}
                className="hover:text-gray-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <DetailRow label="Name" value={viewProduct.name} />
              <DetailRow label="Category" value={viewProduct.category || "-"} />
              <DetailRow label="Supplier" value={viewProduct.supplier || "-"} />
              <DetailRow label="Location" value={viewProduct.location || "-"} />
              <DetailRow
                label="Condition"
                value={viewProduct.condition || "-"}
              />
              <DetailRow
                label="In Stock"
                value={viewProduct.inStock ? "Yes" : "No"}
              />
              <DetailRow
                label="Price"
                value={pk(Math.round(viewProduct.price || 0))}
              />
              <div>
                <div className="text-sm text-gray-600 mb-1">Description</div>
                <div className="rounded-lg border px-3 py-2 text-sm text-gray-800 whitespace-pre-wrap min-h-[60px]">
                  {viewProduct.description || "-"}
                </div>
              </div>
            </div>
            <div className="px-5 py-4 flex items-center justify-end gap-2 border-t">
              <button
                onClick={() => setViewProduct(null)}
                className="px-4 py-2 rounded-lg border hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleAddProduct(viewProduct);
                  setViewProduct(null);
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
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
    <div className="grid grid-cols-3 gap-3 items-start">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="col-span-2 text-sm text-gray-900">{value}</div>
    </div>
  );
}
