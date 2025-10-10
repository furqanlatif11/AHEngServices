"use client";

import { useState, useEffect } from "react";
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

interface Quotation {
  id: string;
  quoteNo: string;
  quoteDate: string;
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
  quotationId?: string;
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

interface Props {
  challanId?: string;
  mode: "create" | "edit";
}

export default function DeliveryChallanForm({ challanId, mode }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [showProductSelector, setShowProductSelector] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [referenceType, setReferenceType] = useState<
    "none" | "po" | "quotation"
  >("none");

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
    if (mode === "edit" && challanId) {
      fetchChallanData();
    } else {
      generateChallanNumber();
    }
  }, [challanId, mode]);

  const fetchInitialData = async () => {
    try {
      const [clientsRes, productsRes, poRes, quotationsRes] = await Promise.all(
        [
          fetch("/api/clients"),
          fetch("/api/products/create"),
          fetch("/api/purchase-orders"),
          fetch("/api/quotations"),
        ]
      );

      const [clientsData, productsData, poData, quotationsData] =
        await Promise.all([
          clientsRes.json(),
          productsRes.json(),
          poRes.json(),
          quotationsRes.json(),
        ]);

      setClients(clientsData);
      setProducts(productsData);
      setPurchaseOrders(poData);
      setQuotations(quotationsData);
    } catch (error) {
      console.error("Error fetching initial data:", error);
    }
  };

  const fetchChallanData = async () => {
    try {
      const response = await fetch(`/api/delivery-challans/${challanId}`);
      if (response.ok) {
        const data = await response.json();
        setFormData(data);
        if (data.purchaseOrderId) setReferenceType("po");
        else if (data.quotationId) setReferenceType("quotation");
      }
    } catch (error) {
      console.error("Error fetching challan data:", error);
    }
  };

  const generateChallanNumber = async () => {
    try {
      const response = await fetch("/api/delivery-challans/next-number");
      if (response.ok) {
        const { challanNumber } = await response.json();
        setFormData((prev) => ({ ...prev, challanNumber }));
      }
    } catch (error) {
      console.error("Error generating challan number:", error);
    }
  };

  const handleReferenceChange = (
    type: "none" | "po" | "quotation",
    id?: string
  ) => {
    setReferenceType(type);

    if (type === "none") {
      setFormData((prev) => ({
        ...prev,
        purchaseOrderId: undefined,
        quotationId: undefined,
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
          quotationId: undefined,
          orderNumber: po.poNumber,
          clientId: po.client.id,
          clientName: po.client.clientName,
          clientContact: po.client.phone,
          clientAddress: po.client.address || "",
          deliveryAddress: po.client.siteAddress || po.client.address || "",
        }));
      }
    } else if (type === "quotation" && id) {
      const quotation = quotations.find((q) => q.id === id);
      if (quotation) {
        setFormData((prev) => ({
          ...prev,
          quotationId: id,
          purchaseOrderId: undefined,
          orderNumber: quotation.quoteNo,
          clientId: quotation.client.id,
          clientName: quotation.client.clientName,
          clientContact: quotation.client.phone,
          clientAddress: quotation.client.address || "",
          deliveryAddress:
            quotation.client.siteAddress || quotation.client.address || "",
        }));
      }
    }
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.clientId || formData.items.length === 0) {
      alert("Please select a client and add at least one item.");
      return;
    }

    setLoading(true);

    try {
      const url =
        mode === "create"
          ? "/api/delivery-challans"
          : `/api/delivery-challans/${challanId}`;

      const method = mode === "create" ? "POST" : "PUT";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push("/delivery-challans");
      } else {
        const error = await response.json();
        alert(`Error: ${error.message}`);
      }
    } catch (error) {
      console.error("Error saving delivery challan:", error);
      alert("Error saving delivery challan");
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      product.productCode?.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/delivery-challans"
          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {mode === "create"
              ? "New Delivery Challan"
              : "Edit Delivery Challan"}
          </h1>
          <p className="text-gray-600 mt-2">
            {mode === "create"
              ? "Create a new delivery challan for your products"
              : "Update delivery challan details"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Basic Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reference Number
              </label>
              <input
                type="text"
                value={formData.referenceNumber || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    referenceNumber: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="DC reference number"
              />
            </div>
          </div>
        </div>

        {/* Reference Selection */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <User className="h-5 w-5 text-blue-600" />
            Reference & Client Information
          </h2>

          {/* Reference Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Reference Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="referenceType"
                  value="none"
                  checked={referenceType === "none"}
                  onChange={() => handleReferenceChange("none")}
                  className="mr-2"
                />
                Direct (No Reference)
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="referenceType"
                  value="po"
                  checked={referenceType === "po"}
                  onChange={() => handleReferenceChange("po")}
                  className="mr-2"
                />
                From Purchase Order
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="referenceType"
                  value="quotation"
                  checked={referenceType === "quotation"}
                  onChange={() => handleReferenceChange("quotation")}
                  className="mr-2"
                />
                From Quotation
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Reference Selection */}
            {referenceType === "po" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Order *
                </label>
                <select
                  value={formData.purchaseOrderId || ""}
                  onChange={(e) => handleReferenceChange("po", e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required={referenceType === "po"}
                >
                  <option value="">Select Purchase Order</option>
                  {purchaseOrders.map((po) => (
                    <option key={po.id} value={po.id}>
                      {po.poNumber} - {po.client.clientName} (${po.grandTotal})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {referenceType === "quotation" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quotation *
                </label>
                <select
                  value={formData.quotationId || ""}
                  onChange={(e) =>
                    handleReferenceChange("quotation", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required={referenceType === "quotation"}
                >
                  <option value="">Select Quotation</option>
                  {quotations.map((quote) => (
                    <option key={quote.id} value={quote.id}>
                      {quote.quoteNo} - {quote.client.clientName} ($
                      {quote.grandTotal})
                    </option>
                  ))}
                </select>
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.clientName} - {client.city}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Order Details */}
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

          {/* Client Information Display */}
          {formData.clientName && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Client Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <strong>Name:</strong> {formData.clientName}
                </div>
                <div>
                  <strong>Contact:</strong> {formData.clientContact || "N/A"}
                </div>
                <div className="md:col-span-2">
                  <strong>Address:</strong> {formData.clientAddress || "N/A"}
                </div>
              </div>
            </div>
          )}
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
                    dispatchMethod: e.target.value as
                      | "SELF"
                      | "CARGO"
                      | "DAEWOO"
                      | "TCS"
                      | "CUSTOM_TRANSPORT",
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
                Dispatch Date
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                required
                placeholder="Enter complete delivery address"
              />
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
              <MapPin className="h-5 w-5 text-blue-600" />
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

          {/* Items List */}
          {formData.items.length > 0 ? (
            <div className="space-y-4">
              {formData.items.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-gray-900">
                        {item.product?.name}
                      </h4>
                      {item.product?.productCode && (
                        <p className="text-sm text-gray-500">
                          Code: {item.product.productCode}
                        </p>
                      )}
                      {item.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id!)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                    <div>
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
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Unit
                      </label>
                      <input
                        type="text"
                        value={item.unit}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            items: prev.items.map((i) =>
                              i.id === item.id
                                ? { ...i, unit: e.target.value }
                                : i
                            ),
                          }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Unit Price
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(e) =>
                          updateItemPrice(
                            item.id!,
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Total Price
                      </label>
                      <input
                        type="number"
                        value={item.totalPrice}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                      />
                    </div>
                  </div>
                </div>
              ))}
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
        <div className="flex justify-end space-x-4">
          <Link
            href="/delivery-challans"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? "Saving..."
              : mode === "create"
              ? "Create Delivery Challan"
              : "Update Delivery Challan"}
          </button>
        </div>
      </form>

      {/* Product Selector Modal */}
      {showProductSelector && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div
              className="fixed inset-0 transition-opacity"
              onClick={() => setShowProductSelector(false)}
            >
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Select Product
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowProductSelector(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <span className="sr-only">Close</span>
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Search products by name or code..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex justify-between items-center p-3 border border-gray-200 rounded-lg mb-2 hover:bg-gray-50 cursor-pointer"
                      onClick={() => addProduct(product)}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {product.name}
                        </h4>
                        {product.productCode && (
                          <p className="text-sm text-gray-500">
                            Code: {product.productCode}
                          </p>
                        )}
                        <p className="text-sm text-gray-600">
                          ${product.price} per {product.unit} • Stock:{" "}
                          {product.stockQuantity}
                        </p>
                      </div>
                      <Plus className="h-5 w-5 text-blue-600" />
                    </div>
                  ))}

                  {filteredProducts.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-gray-500">No products found.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
