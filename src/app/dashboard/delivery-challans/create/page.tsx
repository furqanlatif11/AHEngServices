// app/delivery-challans/create/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Search,
  Calendar,
  MapPin,
  Truck,
  User,
  Save,
  X,
  ChevronDown,
  Box,
} from "lucide-react";
import Link from "next/link";

interface Client {
  id: string;
  clientName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  siteAddress?: string;
  sitePersonContact?: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  stockQuantity: number;
  productCode?: string;
  description?: string;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  poDate: string;
  client: Client;
  grandTotal: number;
  status: string;
}

interface DeliveryChallanItem {
  id?: string;
  productId: string;
  product?: Product;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  description?: string;
}

interface DeliveryChallanForm {
  challanNumber: string;
  challanDate: string;
  orderDate?: string;
  orderNumber?: string;
  referenceNumber?: string;
  purchaseOrderId?: string;
  dispatchDate?: string;
  dispatchMethod: "SELF" | "CARGO" | "DAEWOO" | "TCS" | "CUSTOM_TRANSPORT";
  clientId: string;
  clientName: string;
  clientContact?: string;
  clientAddress?: string;
  deliveryAddress: string;
  deliveryDate?: string;
  deliveryTime?: string;
  deliveredBy?: string;
  receivedBy?: string;
  items: DeliveryChallanItem[];
  totalQuantity: number;
}

// Searchable Dropdown Component
interface SearchableDropdownProps {
  options: PurchaseOrder[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  isLoading: boolean;
  disabled?: boolean;
}

const SearchableDropdown: React.FC<SearchableDropdownProps> = ({
  options,
  value,
  onChange,
  placeholder,
  isLoading,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter(
    (option) =>
      option.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.client.clientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedOption = options.find((option) => option.id === value);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className={`w-full px-4 py-2 border rounded-lg cursor-pointer flex items-center justify-between ${
          disabled
            ? "bg-gray-100 cursor-not-allowed"
            : "bg-white hover:border-blue-300"
        } ${
          isOpen ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-300"
        }`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span className={selectedOption ? "text-gray-900" : "text-gray-500"}>
          {selectedOption
            ? `${selectedOption.poNumber} - ${
                selectedOption.client.clientName
              } ($${selectedOption.grandTotal.toLocaleString()})`
            : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-gray-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-hidden">
          <div className="p-2 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search purchase orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                autoFocus
              />
            </div>
          </div>

          <div className="max-h-48 overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center py-4">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-sm text-gray-600">Loading...</span>
              </div>
            ) : filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option.id}
                  className={`px-4 py-3 cursor-pointer hover:bg-blue-50 transition-colors ${
                    value === option.id
                      ? "bg-blue-100 text-blue-900"
                      : "text-gray-900"
                  }`}
                  onClick={() => handleSelect(option.id)}
                >
                  <div className="font-medium">{option.poNumber}</div>
                  <div className="text-sm text-gray-600">
                    {option.client.clientName} • $
                    {option.grandTotal.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Date: {new Date(option.poDate).toLocaleDateString()}
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                {searchTerm
                  ? "No matching purchase orders found"
                  : "No purchase orders available"}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default function CreateDeliveryChallanPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [showProductSelector, setShowProductSelector] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [referenceType, setReferenceType] = useState<"none" | "po">("none");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dataLoading, setDataLoading] = useState({
    clients: true,
    products: true,
    purchaseOrders: true,
  });

  const [formData, setFormData] = useState<DeliveryChallanForm>({
    challanNumber: "",
    challanDate: new Date().toISOString().split("T")[0],
    dispatchMethod: "SELF",
    clientId: "",
    clientName: "",
    deliveryAddress: "",
    items: [],
    totalQuantity: 0,
  });

  useEffect(() => {
    fetchInitialData();
    generateChallanNumber();
  }, []);

  const fetchInitialData = async () => {
    console.log("Starting to fetch initial data...");

    // Fetch clients
    setDataLoading((prev) => ({ ...prev, clients: true }));
    try {
      const clientsRes = await fetch("/api/clients");
      console.log("Clients response status:", clientsRes.status);
      if (clientsRes.ok) {
        const clientsData = await clientsRes.json();
        console.log("Clients data:", clientsData.length, "clients found");
        setClients(clientsData);
      } else {
        console.error("Failed to fetch clients - Status:", clientsRes.status);
        const errorText = await clientsRes.text();
        if (errorText.includes("<!DOCTYPE html>")) {
          setErrors((prev) => ({
            ...prev,
            clients: "Clients API endpoint not found",
          }));
        } else {
          setErrors((prev) => ({ ...prev, clients: "Failed to load clients" }));
        }
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
      setErrors((prev) => ({
        ...prev,
        clients: "Network error while loading clients",
      }));
    }
    setDataLoading((prev) => ({ ...prev, clients: false }));

    // Fetch products
    setDataLoading((prev) => ({ ...prev, products: true }));
    try {
      const productsRes = await fetch("/api/products/create");
      console.log("Products response status:", productsRes.status);
      if (productsRes.ok) {
        const productsData = await productsRes.json();
        console.log("Products data:", productsData.length, "products found");
        if (productsData.length > 0) {
          console.log("Sample product:", productsData[0]);
        }
        setProducts(productsData);
      } else {
        console.error("Failed to fetch products - Status:", productsRes.status);
        const errorText = await productsRes.text();
        if (errorText.includes("<!DOCTYPE html>")) {
          setErrors((prev) => ({
            ...prev,
            products:
              "Products API endpoint not found - Please create /api/products/route.ts",
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            products: "Failed to load products",
          }));
        }
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setErrors((prev) => ({
        ...prev,
        products: "Network error while loading products",
      }));
    }
    setDataLoading((prev) => ({ ...prev, products: false }));

    // Fetch purchase orders (optional)
    setDataLoading((prev) => ({ ...prev, purchaseOrders: true }));
    try {
      const poRes = await fetch("/api/purchase-orders?status=CONFIRMED");
      console.log("Purchase orders response status:", poRes.status);
      if (poRes.ok) {
        const poData = await poRes.json();
        console.log("Purchase orders data:", poData.length, "POs found");
        setPurchaseOrders(poData);
      } else {
        console.error(
          "Failed to fetch purchase orders - Status:",
          poRes.status
        );
        const errorText = await poRes.text();
        if (errorText.includes("<!DOCTYPE html>")) {
          console.log("Purchase Orders API not found - this is optional");
          // Don't show error for optional features
        } else {
          setErrors((prev) => ({
            ...prev,
            purchaseOrders: "Failed to load purchase orders",
          }));
        }
      }
    } catch (error) {
      console.error("Error fetching purchase orders:", error);
      // Don't show error for optional features
    }
    setDataLoading((prev) => ({ ...prev, purchaseOrders: false }));
  };

  const generateChallanNumber = async () => {
    try {
      const response = await fetch("/api/delivery-challan/next-number");
      if (response.ok) {
        const { challanNumber } = await response.json();
        setFormData((prev) => ({ ...prev, challanNumber }));
      }
    } catch (error) {
      console.error("Error generating challan number:", error);
    }
  };

  const handleReferenceChange = (type: "none" | "po", id?: string) => {
    setReferenceType(type);

    if (type === "none") {
      setFormData((prev) => ({
        ...prev,
        purchaseOrderId: undefined,
        orderNumber: "",
        clientId: "",
        clientName: "",
        clientContact: "",
        clientAddress: "",
        deliveryAddress: "",
        items: [],
      }));
    } else if (type === "po" && id) {
      const po = purchaseOrders.find((p) => p.id === id);
      if (po) {
        setFormData((prev) => ({
          ...prev,
          purchaseOrderId: id,
          orderNumber: po.poNumber,
          clientId: po.client.id,
          clientName: po.client.clientName,
          clientContact: po.client.phone,
          clientAddress: po.client.address || "",
          deliveryAddress: po.client.siteAddress || po.client.address || "",
        }));
      }
    }

    // Clear validation errors when changing reference
    setErrors({});
  };

  const handlePurchaseOrderChange = (poId: string) => {
    handleReferenceChange("po", poId);
  };

  const handleClientChange = (clientId: string) => {
    const client = clients.find((c) => c.id === clientId);
    if (client) {
      setFormData((prev) => ({
        ...prev,
        clientId: client.id,
        clientName: client.clientName,
        clientContact: client.phone,
        clientAddress: client.address || "",
        deliveryAddress: client.siteAddress || client.address || "",
      }));
      setErrors((prev) => ({ ...prev, clientId: "" }));
    }
  };

  const addProduct = (product: Product) => {
    const existingItem = formData.items.find(
      (item) => item.productId === product.id
    );

    if (existingItem) {
      updateItemQuantity(existingItem.id || "", existingItem.quantity + 1);
    } else {
      const newItem: DeliveryChallanItem = {
        id: Date.now().toString(),
        productId: product.id,
        product,
        quantity: 1,
        unit: product.unit,
        unitPrice: product.price,
        totalPrice: product.price,
        description: product.description,
      };

      setFormData((prev) => ({
        ...prev,
        items: [...prev.items, newItem],
        totalQuantity: prev.totalQuantity + 1,
      }));
    }

    setShowProductSelector(false);
    setProductSearch("");
    setErrors((prev) => ({ ...prev, items: "" }));
  };

  const updateItemQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity,
            totalPrice: quantity * item.unitPrice,
          };
        }
        return item;
      }),
      totalQuantity: prev.items.reduce((sum, item) => {
        return sum + (item.id === itemId ? quantity : item.quantity);
      }, 0),
    }));
  };

  const updateItemPrice = (itemId: string, unitPrice: number) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            unitPrice,
            totalPrice: item.quantity * unitPrice,
          };
        }
        return item;
      }),
    }));
  };

  const updateItemUnit = (itemId: string, unit: string) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === itemId) {
          return { ...item, unit };
        }
        return item;
      }),
    }));
  };

  const updateItemDescription = (itemId: string, description: string) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === itemId) {
          return { ...item, description };
        }
        return item;
      }),
    }));
  };

  const removeItem = (itemId: string) => {
    setFormData((prev) => {
      const itemToRemove = prev.items.find((item) => item.id === itemId);
      return {
        ...prev,
        items: prev.items.filter((item) => item.id !== itemId),
        totalQuantity: prev.totalQuantity - (itemToRemove?.quantity || 0),
      };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.challanNumber.trim()) {
      newErrors.challanNumber = "Challan number is required";
    }

    if (!formData.challanDate) {
      newErrors.challanDate = "Challan date is required";
    }

    if (!formData.clientId) {
      newErrors.clientId = "Client selection is required";
    }

    if (!formData.deliveryAddress.trim()) {
      newErrors.deliveryAddress = "Delivery address is required";
    }

    if (formData.items.length === 0) {
      newErrors.items = "At least one item is required";
    }

    // Validate individual items
    const itemErrors = formData.items.some(
      (item) =>
        !item.quantity ||
        item.quantity <= 0 ||
        !item.unitPrice ||
        item.unitPrice < 0
    );

    if (itemErrors) {
      newErrors.items = "All items must have valid quantity and price";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setLoading(true);

    try {
      const response = await fetch("/api/delivery-challan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // const createdChallan = await response.json()
        router.push(`/dashboard/delivery-challans/`);
      } else {
        const error = await response.json();
        setErrors({
          submit: error.message || "Failed to create delivery challan",
        });
      }
    } catch (error) {
      console.error("Error creating delivery challan:", error);
      setErrors({ submit: "Network error. Please try again." });
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  const filteredProducts = Array.isArray(products)
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
          product.productCode
            ?.toLowerCase()
            .includes(productSearch.toLowerCase())
      )
    : [];

  // const totalValue = formData.items.reduce(
  //   (sum, item) => sum + item.totalPrice,
  //   0
  // );

  return (
    <div className="container mx-auto px-4 py-4">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard/delivery-challans"
          className="p-2 bg-blue-100 text-blue-600  hover:bg-blue-200 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Create New Delivery Challan
          </h1>
          <p className="text-gray-600 mt-2">
            Create a new delivery challan for your products
          </p>
        </div>
      </div>

      {/* Debug Information (only in development) */}
      {/* {process.env.NODE_ENV === "development" && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-medium text-yellow-800 mb-2">
            Debug Information
          </h3>
          <div className="text-xs text-yellow-700 space-y-1">
            <p>
              Clients:{" "}
              {Array.isArray(clients)
                ? `${clients.length} loaded`
                : `Invalid data type: ${typeof clients}`}
            </p>
            <p>
              Products:{" "}
              {Array.isArray(products)
                ? `${products.length} loaded`
                : `Invalid data type: ${typeof products}`}
            </p>
            <p>
              Purchase Orders:{" "}
              {Array.isArray(purchaseOrders)
                ? `${purchaseOrders.length} loaded`
                : `Invalid data type: ${typeof purchaseOrders}`}
            </p>
            {errors.products && (
              <p className="text-red-600">Products Error: {errors.products}</p>
            )}
            {errors.clients && (
              <p className="text-red-600">Clients Error: {errors.clients}</p>
            )}
            {errors.purchaseOrders && (
              <p className="text-red-600">PO Error: {errors.purchaseOrders}</p>
            )}
            <p>Data loading states: {JSON.stringify(dataLoading)}</p>
          </div>
        </div>
      )} */}

      {/* Error Display */}
      {errors.submit && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <X className="h-5 w-5 text-red-400 mr-2" />
            <p className="text-red-800">{errors.submit}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          {/* Basic Information Block */}
          <div className="bg-blue-100 rounded-xl shadow-md border border-blue-400 p-6 transition hover:shadow-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Basic Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Challan Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Challan Number *
                </label>
                <input
                  type="text"
                  value={formData.challanNumber}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      challanNumber: e.target.value,
                    }))
                  }
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.challanNumber
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Auto-generated"
                  required
                />
                {errors.challanNumber && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.challanNumber}
                  </p>
                )}
              </div>

              {/* Challan Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Challan Date *
                </label>
                <input
                  type="date"
                  value={formData.challanDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      challanDate: e.target.value,
                    }))
                  }
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.challanDate
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300"
                  }`}
                  required
                />
                {errors.challanDate && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.challanDate}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Reference & Client Information Block */}
          <div className="bg-blue-100 rounded-xl shadow-md border border-blue-500 p-6 transition hover:shadow-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <User className="h-5 w-5 text-blue-600" />
              Reference & Client Information
            </h2>

            {/* Reference Type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Reference Type
              </label>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="referenceType"
                    value="none"
                    checked={referenceType === "none"}
                    onChange={() => handleReferenceChange("none")}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">
                    Direct (No Reference)
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="referenceType"
                    value="po"
                    checked={referenceType === "po"}
                    onChange={() => handleReferenceChange("po")}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">
                    From Purchase Order
                  </span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Purchase Order / Client Selector */}
              {referenceType === "po" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Purchase Order *
                  </label>
                  <SearchableDropdown
                    options={purchaseOrders}
                    value={formData.purchaseOrderId || ""}
                    onChange={handlePurchaseOrderChange}
                    placeholder="Select Purchase Order"
                    isLoading={dataLoading.purchaseOrders}
                    disabled={
                      !Array.isArray(purchaseOrders) ||
                      purchaseOrders.length === 0
                    }
                  />
                  {!Array.isArray(purchaseOrders) &&
                    !dataLoading.purchaseOrders && (
                      <p className="text-yellow-600 text-sm mt-1">
                        Unable to load purchase orders. You can still create a
                        direct delivery challan.
                      </p>
                    )}
                </div>
              )}

              {referenceType === "none" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Client *
                  </label>
                  <select
                    value={formData.clientId}
                    onChange={(e) => handleClientChange(e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.clientId
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    }`}
                    required
                  >
                    <option value="">Select Client</option>
                    {Array.isArray(clients) && clients.length > 0 ? (
                      clients.map((client) => (
                        <option key={client.id} value={client.id}>
                          {client.clientName} - {client.city || "No City"}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>
                        {dataLoading.clients
                          ? "Loading clients..."
                          : "No clients available"}
                      </option>
                    )}
                  </select>
                  {errors.clientId && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.clientId}
                    </p>
                  )}
                </div>
              )}

              {/* Order Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Order Date
                </label>
                <input
                  type="date"
                  value={formData.orderDate || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      orderDate: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Client Info Display */}
            {formData.clientName && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-sm font-medium text-blue-900 mb-3">
                  Selected Client
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-blue-800">Name:</span>
                    <span className="text-blue-700 ml-2">
                      {formData.clientName}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-800">Contact:</span>
                    <span className="text-blue-700 ml-2">
                      {formData.clientContact || "N/A"}
                    </span>
                  </div>
                  {formData.clientAddress && (
                    <div className="md:col-span-2">
                      <span className="font-medium text-blue-800">
                        Address:
                      </span>
                      <span className="text-blue-700 ml-2">
                        {formData.clientAddress}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Delivery Information */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Truck className="h-5 w-5 text-blue-600" />
            Delivery Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dispatch Method *
              </label>
              <select
                value={formData.dispatchMethod}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    dispatchMethod: e.target
                      .value as DeliveryChallanForm["dispatchMethod"],
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="SELF">Self Delivery</option>
                <option value="CARGO">Cargo Service</option>
                <option value="DAEWOO">Daewoo Express</option>
                <option value="TCS">TCS Courier</option>
                <option value="CUSTOM_TRANSPORT">Custom Transport</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expected Dispatch Date
              </label>
              <input
                type="date"
                value={formData.dispatchDate || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    dispatchDate: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivery Address *
              </label>
              <textarea
                value={formData.deliveryAddress}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    deliveryAddress: e.target.value,
                  }))
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.deliveryAddress
                    ? "border-red-300 bg-red-50"
                    : "border-gray-300"
                }`}
                rows={3}
                required
                placeholder="Enter complete delivery address"
              />
              {errors.deliveryAddress && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.deliveryAddress}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expected Delivery Date
              </label>
              <input
                type="date"
                value={formData.deliveryDate || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    deliveryDate: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivery Time
              </label>
              <input
                type="time"
                value={formData.deliveryTime || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    deliveryTime: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivered By
              </label>
              <input
                type="text"
                value={formData.deliveredBy || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    deliveredBy: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Name of person delivering"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Received By
              </label>
              <input
                type="text"
                value={formData.receivedBy || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    receivedBy: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Name of person receiving"
              />
            </div>
          </div>
        </div>

        {/* Items Section */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Box className="h-5 w-5 text-blue-600" />
              Items ({formData.totalQuantity} total)
            </h2>
            <button
              type="button"
              onClick={() => setShowProductSelector(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </button>
          </div>

          {errors.items && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{errors.items}</p>
            </div>
          )}

          {/* Items List */}
          {formData.items.length > 0 ? (
            <div className="space-y-4">
              {formData.items.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-gray-900">
                        {item.product?.name}
                      </h4>
                      {item.product?.productCode && (
                        <p className="text-sm text-gray-500">
                          Code: {item.product.productCode}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id!)}
                      className="text-red-600 hover:text-red-800 p-1"
                      title="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 min-w-full items-start">
                    {/* Description - spans 3 columns on desktop */}
                    <div className=" md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description (Optional)
                      </label>
                      <textarea
                        value={item.description || ""}
                        onChange={(e) =>
                          updateItemDescription(item.id!, e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows={2}
                        placeholder="Additional notes or specifications for this item"
                      />
                    </div>

                    {/* Quantity */}
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Quantity *
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateItemQuantity(
                            item.id!,
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    {/* Unit */}
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Unit
                      </label>
                      <input
                        type="text"
                        value={item.unit}
                        onChange={(e) =>
                          updateItemUnit(item.id!, e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., Nos, Kg, Meter"
                      />
                    </div>
                     <div className="hidden">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Unit Price *
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={item.unitPrice}
                        onChange={(e) => updateItemPrice(item.id!, parseFloat(e.target.value) || 1)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                        disabled
                      />
                    </div>

                    <div className="hidden">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Total Price
                      </label>
                      <input
                        type="number"
                        value={item.totalPrice}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-700"
                      />
                    </div>

                    {/* Stock */}
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Stock Available
                      </label>
                      <div className="px-3 py-2 text-sm text-gray-600 bg-gray-100 rounded-md">
                        {item.product?.stockQuantity || 0}{" "}
                        {item.product?.unit || "units"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Items Summary */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                <div className="flex justify-between items-center">
                  <div className="text-sm text-blue-800">
                    <span className="font-medium">Total Items:</span>{" "}
                    {formData.totalQuantity} units
                  </div>
                 
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
              <MapPin className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No items added
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by adding products to this delivery challan.
              </p>
              <button
                type="button"
                onClick={() => setShowProductSelector(true)}
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </button>
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4">
          <Link
            href="/dashboard/delivery-challans"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Creating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Create Delivery Challan
              </>
            )}
          </button>
        </div>
      </form>

      {/* Product Selector Modal */}
      {showProductSelector && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setShowProductSelector(false)}
            ></div>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <div className="bg-white px-6 pt-6 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Select Products
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowProductSelector(false)}
                    className="text-gray-400 hover:text-gray-600 p-2"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Debug Info
                {process.env.NODE_ENV === "development" && (
                  <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm">
                    <p>
                      <strong>Debug:</strong> {products.length} products loaded
                    </p>
                    {errors.products && (
                      <p className="text-red-600">Error: {errors.products}</p>
                    )}
                  </div>
                )} */}

                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Search products by name or code..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      autoFocus
                    />
                  </div>
                </div>

                {dataLoading.products ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-gray-600">
                      Loading products...
                    </span>
                  </div>
                ) : (
                  <div className="max-h-96 overflow-y-auto">
                    <div className="grid grid-cols-1 gap-2">
                      {filteredProducts.map((product) => {
                        const isAlreadyAdded = formData.items.some(
                          (item) => item.productId === product.id
                        );

                        return (
                          <div
                            key={product.id}
                            className={`flex justify-between items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                              isAlreadyAdded
                                ? "bg-blue-50 border-blue-200"
                                : "border-gray-200 hover:bg-gray-50"
                            }`}
                            onClick={() =>
                              !isAlreadyAdded && addProduct(product)
                            }
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-3">
                                <h4 className="font-medium text-gray-900">
                                  {product.name}
                                </h4>
                                {isAlreadyAdded && (
                                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                                    Added
                                  </span>
                                )}
                                {/* {product.stockQuantity <= 0 && (
                                  <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                                    Out of Stock
                                  </span>
                                )} */}
                              </div>
                              {product.productCode && (
                                <p className="text-sm text-gray-500 mt-1">
                                  Code: {product.productCode}
                                </p>
                              )}
                              {/* <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                                <span>
                                  ${product.price.toFixed(2)} per {product.unit}
                                </span>
                                <span
                                  className={`${
                                    product.stockQuantity > 0
                                      ? "text-green-600"
                                      : "text-red-600"
                                  }`}
                                >
                                  Stock: {product.stockQuantity}
                                </span>
                              </div> */}
                              {product.description && (
                                <p className="text-sm text-gray-500 mt-1 truncate">
                                  {product.description}
                                </p>
                              )}
                            </div>

                            {!isAlreadyAdded && product.stockQuantity > 0 && (
                              <div className="ml-4">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                  <Plus className="h-4 w-4 text-blue-600" />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {filteredProducts.length === 0 && !dataLoading.products && (
                      <div className="text-center py-8">
                        <Search className="mx-auto h-12 w-12 text-gray-400" />
                        <p className="text-gray-500 mt-2">
                          {productSearch
                            ? "No products found matching your search."
                            : products.length === 0
                            ? "No products available. Please add products first."
                            : "No products to display."}
                        </p>
                        {productSearch && (
                          <button
                            type="button"
                            onClick={() => setProductSearch("")}
                            className="mt-2 text-blue-600 hover:text-blue-800 text-sm"
                          >
                            Clear search
                          </button>
                        )}
                        {products.length === 0 && (
                          <div className="mt-4">
                            <Link
                              href="/products/create"
                              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add Products
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="bg-gray-50 px-6 py-4">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">
                    {formData.items.length} item
                    {formData.items.length !== 1 ? "s" : ""} selected
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowProductSelector(false)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
