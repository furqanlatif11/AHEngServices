"use client";

import { useEffect, useState } from "react";
import { useQuotations } from "@/hooks/useQuotation";
import { Client } from "@/types/clients";
import Link from "next/link";
import {
  CalendarDays,
  Copy,
  Eye,
  EyeOff,
  CheckCircle,
  Package,
  Users,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  description?: string;
  supplier?: string;
  location?: string;
  condition?: string;
  inStock: boolean;
}

export default function DashboardPage() {
  const { quotations, loading } = useQuotations();
  const [products, setProducts] = useState<Product[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);

  // Local UI states for quotation cards
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hiddenPrices, setHiddenPrices] = useState<Record<string, boolean>>({});

  // Copy handler
  const handleCopy = (quoteNo: string) => {
    navigator.clipboard.writeText(quoteNo);
    setCopiedId(quoteNo);
    setTimeout(() => setCopiedId(null), 2000);
  };

  useEffect(() => {
    if (quotations.length > 0) {
      const initialState: Record<string, boolean> = {};
      quotations.forEach((q) => {
        initialState[q.quoteNo] = true; // 👈 all hidden by default
      });
      setHiddenPrices(initialState);
    }
  }, [quotations]);

  // Toggle price visibility per quotation
  const togglePrice = (quoteNo: string) => {
    setHiddenPrices((prev) => ({
      ...prev,
      [quoteNo]: !prev[quoteNo],
    }));
  };

  // Fetch products
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch("/api/products/create"); // ✅ corrected endpoint
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoadingProducts(false);
    }
  };

  // Fetch clients
  const fetchClients = async () => {
    setLoadingClients(true);
    try {
      const res = await fetch("/api/clients");
      if (!res.ok) throw new Error("Failed to fetch clients");
      const data: Client[] = await res.json();
      setClients(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingClients(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchClients();
  }, []);

  return (
    <div className="p-6 space-y-8 bg-secondaryBlue rounded-2xl shadow border border-primaryBlue ">
      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Quotations */}
        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold  bg-primaryBlue p-6 text-white rounded-t-2xl">
            Quotations
          </h2>
          <div className="p-6">
            <span className="text-sm text-gray-500">Latest records</span>
            <p className="text-5xl font-bold text-blue-600 mt-2">
              {loading ? "…" : quotations.length}{" "}
              <span className="text-sm text-gray-500 px-4">Nos.</span>
            </p>
            <div className="flex gap-2 mt-4">
              <Link
                href="/dashboard/quotations/create-quotation"
                className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 transition w-full"
              >
                + Create New
              </Link>
              <Link
                href="/dashboard/quotations/all-quotations"
                className="px-4 py-2 text-sm rounded-md bg-black text-white hover:bg-gray-700 transition w-full"
              >
                Manage
              </Link>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-white bg-green-600 p-6 rounded-t-2xl">
            Products
          </h2>
          <div className="p-6">
            <span className="text-sm text-gray-500">Inventory count</span>
            <p className="text-5xl font-bold text-green-600 mt-2">
              {loadingProducts ? "…" : products.length}
              <span className="text-sm text-gray-500 px-4">Nos.</span>
            </p>
            <Link
              href="/dashboard/products"
              className="block px-4 py-2 text-sm rounded-md bg-green-600 text-white hover:bg-green-700 transition mt-4 text-center"
            >
              + Add New Product
            </Link>
          </div>
        </div>

        {/* Clients */}
        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl p-6 bg-[#222222] text-white rounded-t-2xl font-semibold">
            Clients
          </h2>
          <div className="p-6">
            <span className="text-sm text-gray-500">Total clients</span>
            <p className="text-5xl font-bold text-[#222222] mt-2">
              {loadingClients ? "…" : clients.length}
              <span className="text-sm text-gray-500 px-4">Nos.</span>
            </p>
            <Link
              href="/dashboard/clients"
              className="block px-4 py-2 text-sm rounded-md bg-[#222222] text-white hover:bg-gray-700 transition mt-4 text-center"
            >
              + Add New Client
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Data Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Quotations */}
        <div className="bg-white rounded-xl shadow">
          <h3 className="text-xl bg-primaryBlue p-6 font-semibold rounded-t-2xl text-white">
            Recent Quotations
          </h3>
          {loading ? (
            <p className="p-6">Loading quotations…</p>
          ) : quotations.length === 0 ? (
            <p className="p-6 text-gray-500">No quotations found.</p>
          ) : (
            quotations.slice(0, 10).map((q) => {
              const priceHidden = hiddenPrices[q.quoteNo] || false;
              const isCopied = copiedId === q.quoteNo;

              return (
                <div
                  key={q.quoteNo}
                  className="border border-primaryBlue rounded-lg hover:bg-gray-50 transition p-6 m-4"
                >
                  {/* Quote No + Copy */}
                  <div className="flex items-center justify-between">
                    <p className="font-medium bg-secondaryBlue inline-block px-3 py-1 rounded-md text-primaryBlue">
                      #{q.quoteNo} — {q.quoteTo}
                    </p>
                    <button
                      onClick={() => handleCopy(q.quoteNo)}
                      className="ml-3 text-gray-500 hover:text-primaryBlue flex items-center gap-1 text-sm"
                    >
                      {isCopied ? (
                        <CheckCircle size={15} className="text-green-500" />
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                  </div>

                  {/* Price + Toggle */}
                  <div className="flex justify-between text-lg mt-3 mb-2">
                    {priceHidden ? (
                      <p className="bg-gray-100 px-3 py-1 rounded-md text-gray-500 italic">
                        Price Hidden
                      </p>
                    ) : (
                      <p className="bg-green-100 px-3 py-1 rounded-md">
                        <span className="text-green-700 font-semibold text-xl">
                          Pkr. {q.grandTotal || "N/A"} Rs.
                        </span>
                      </p>
                    )}
                    <button
                      onClick={() => togglePrice(q.quoteNo)}
                      className="ml-3 text-gray-500 hover:text-primaryBlue flex items-center gap-1"
                    >
                      {priceHidden ? <Eye size={15} /> : <EyeOff size={15} />}
                    </button>
                  </div>

                  {/* Status */}
                  <span
                    className={`px-2 rounded-sm text-sm font-medium ${
                      q.status === "approved"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {q.status || "Pending"}
                  </span>

                  {/* Date */}
                  <p className="text-sm text-gray-400 mt-3 flex items-center gap-1 justify-end">
                    <CalendarDays className="text-primaryBlue" size={20} />
                    Issued On: {new Date(q.createdAt).toLocaleDateString()}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Products + Clients */}
        <div className="space-y-6">
          {/* Recent Products */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Package className="text-green-600" size={20} />
              Recent Products
            </h2>
            {loadingProducts ? (
              <p>Loading products…</p>
            ) : products.length === 0 ? (
              <p className="text-gray-500">No products found.</p>
            ) : (
              <ul className="space-y-3">
                {products.slice(0, 5).map((p) => (
                  <li
                    key={p.id}
                    className="p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100 transition"
                  >
                    <span className="font-medium text-gray-800">{p.name}</span>
                    <p className="text-xs text-gray-500">
                      {p.category || "Uncategorized"}
                    </p>
                    <p className="text-xs text-gray-400">💲 {p.price} Rs.</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Recent Clients */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Users className="text-[#222222]" size={20} />
              Recent Clients
            </h2>
            {loadingClients ? (
              <p>Loading clients…</p>
            ) : clients.length === 0 ? (
              <p className="text-gray-500">No clients found.</p>
            ) : (
              <ul className="space-y-3">
                {clients.slice(0, 5).map((c) => (
                  <li
                    key={c.id}
                    className="p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100 transition"
                  >
                    <span className="font-medium text-gray-800">
                      {c.clientName}
                    </span>
                    <p className="text-xs text-gray-500">
                      {c.city}, {c.country}
                    </p>
                    <p className="text-xs text-gray-400">
                      📧 {c.email || "N/A"}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
