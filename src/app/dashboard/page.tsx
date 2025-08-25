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
  FileSpreadsheet,
  Box,
  UserCheck,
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

// Skeleton Components
const QuotationSkeleton = () => (
  <div className="border border-primaryBlue rounded-lg p-6 m-4 animate-pulse">
    <div className="flex items-center justify-between mb-3">
      <div className="h-6 bg-gray-200 rounded-md w-40"></div>
      <div className="h-4 w-4 bg-gray-200 rounded"></div>
    </div>
    <div className="flex justify-between mb-2">
      <div className="h-8 bg-gray-200 rounded-md w-32"></div>
      <div className="h-6 w-6 bg-gray-200 rounded"></div>
    </div>
    <div className="h-6 bg-gray-200 rounded w-20 mb-3"></div>
    <div className="flex justify-end">
      <div className="h-4 bg-gray-200 rounded w-24"></div>
    </div>
  </div>
);

const ProductSkeleton = () => (
  <li className="flex justify-between items-center p-4 bg-gray-50 animate-pulse">
    <div>
      <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
      <div className="h-3 bg-gray-200 rounded w-20"></div>
    </div>
    <div className="h-4 bg-gray-200 rounded w-16"></div>
  </li>
);

const ClientSkeleton = () => (
  <li className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm animate-pulse">
    <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
    <div className="flex-1 min-w-0">
      <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
      <div className="h-3 bg-gray-200 rounded w-24"></div>
    </div>
    <div className="hidden sm:block">
      <div className="h-3 bg-gray-200 rounded w-20"></div>
    </div>
  </li>
);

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
            <div className="flex gap-2 mt-4 text-center">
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
          <div className="flex items-center gap-4 bg-primaryBlue p-6 rounded-t-2xl">
            <div className="bg-blue-100 rounded-md ">
              <FileSpreadsheet size={30} className="text-primaryBlue m-2 " />
            </div>
            <h3 className="text-xl  font-semibold text-white">
              Recent Quotations
            </h3>
          </div>
          {loading ? (
            <div>
              {Array.from({ length: 3 }).map((_, index) => (
                <QuotationSkeleton key={index} />
              ))}
            </div>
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
          <div className="bg-white  rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-4 bg-green-600 p-6 rounded-t-2xl">
              <div className="bg-green-100 rounded-md ">
                <Box size={30} className="text-green-600 m-2 " />
              </div>
              <h3 className="text-xl  font-semibold text-white">
                Recent Products Added
              </h3>
            </div>
            {loadingProducts ? (
              <div className="p-6">
                <ul className="bg-white rounded-xl shadow-sm divide-y divide-gray-200">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <ProductSkeleton key={index} />
                  ))}
                </ul>
              </div>
            ) : products.length === 0 ? (
              <p className="p-6 text-gray-500">No products found.</p>
            ) : (
              <div className="p-6">
                <ul className="bg-white rounded-xl shadow-sm divide-y divide-gray-200">
                  {products.slice(0, 5).map((p, i) => (
                    <li
                      key={p.id}
                      className={`flex justify-between items-center p-4 ${
                        i % 2 === 0 ? "bg-gray-50" : "bg-white"
                      } hover:bg-gray-100 transition`}
                    >
                      <div>
                        <p className="font-medium text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-500">
                          {p.category || "Uncategorized"}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-gray-800">
                        {p.price} Rs.
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Recent Clients */}
          <div className="bg-white x rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-4 bg-black p-6 rounded-t-2xl">
              <div className="bg-white rounded-md ">
                <UserCheck size={30} className="text-black m-2 " />
              </div>
              <h3 className="text-xl  font-semibold text-white">
                Recent Clients Added
              </h3>
            </div>
            {loadingClients ? (
              <ul className="space-y-4 p-6">
                {Array.from({ length: 5 }).map((_, index) => (
                  <ClientSkeleton key={index} />
                ))}
              </ul>
            ) : clients.length === 0 ? (
              <p className="p-6 text-gray-500">No clients found.</p>
            ) : (
              <ul className="space-y-4 p-6">
                {clients.slice(0, 5).map((c) => (
                  <li
                    key={c.id}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:bg-gray-50 transition"
                  >
                    {/* Initials Avatar */}
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white font-bold shadow-sm">
                      {c.clientName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)}
                    </div>

                    {/* Client Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {c.clientName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {c.city}, {c.country}
                      </p>
                    </div>

                    {/* Contact Info */}
                    <div className="hidden sm:block text-xs text-gray-500 text-right">
                      <p className="flex items-center gap-1">
                        <span className="text-gray-400">📧</span>
                        {c.email || "N/A"}
                      </p>
                    </div>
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