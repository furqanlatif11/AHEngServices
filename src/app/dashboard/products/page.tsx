"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AddProductModal from "./components/product-modal";
import ViewProductModal from "./components/view-product-modal";
import DeleteProductModal from "./components/delete-product-modal";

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

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  // Fetch products
  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/products/create");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!deletingProduct) return;
    try {
      const res = await fetch(`/api/products/${deletingProduct.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deletingProduct.id));
      } else {
        alert("Failed to delete product");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    } finally {
      setDeletingProduct(null);
    }
  };

  // Filter products based on search query
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
  );

  return (
    <div className=" bg-white   rounded-lg shadow-md">
      {/* Header and controls */}
      <div className="flex flex-col md:flex-row justify-between bg-primaryBlue text-white p-6 items-start md:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">Products</h1>
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border px-4 py-2 rounded-lg text-primaryBlue focus:ring-2 focus:ring-blue-500 w-full md:w-96"
          />
          <button
            onClick={() => {
              setEditingProduct(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-white hover:bg-secondaryBlue text-primaryBlue px-4 py-2 rounded-lg transition"
          >
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="w-full overflow-hidden">
          <table className="w-full table-fixed border-collapse rounded-lg overflow-hidden">
            <thead className="bg-primaryBlue text-white ">
              <tr>
                <th className="px-6 py-3 text-left text-lg font-medium">
                  Name
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium">
                  Category
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium">
                  Price
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium">
                  Location
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {isLoading ? (
                <article className="flex text-center items-center justify-center w-full h-full p-6">
                  <article className="w-10 h-10 border-4 border-t-blue-500 border-gray-300 rounded-full animate-spin"></article>
                </article>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center">
                    No products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p, idx) => (
                  <tr
                    key={p.id}
                    className={`${
                      idx % 2 === 0 ? "bg-blue-50" : "bg-blue-100"
                    } hover:bg-blue-200 transition-colors`}
                  >
                    <td className="px-4 py-3 truncate" title={p.name}>
                      {p.name}
                    </td>
                    <td
                      className="px-4 py-3 text-center truncate"
                      title={p.category || "-"}
                    >
                      {p.category || "-"}
                    </td>
                    <td className="px-4 py-3 text-center">Pkr {p.price}</td>
                    <td
                      className="px-4 py-3 text-center truncate"
                      title={p.location || "-"}
                    >
                      {p.location ? `at ${p.location}` : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap flex gap-2 justify-center">
                      <button
                        title="View"
                        className="p-2 text-blue-700 hover:bg-blue-50 rounded-md"
                        onClick={() => setViewingProduct(p)}
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                      {viewingProduct && (
                        <ViewProductModal
                          product={viewingProduct}
                          onClose={() => setViewingProduct(null)}
                        />
                      )}

                      <button
                        title="Edit"
                        className="p-2 text-blue-700 hover:bg-blue-50 rounded-md"
                        onClick={() => {
                          setEditingProduct(p);
                          setIsModalOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </button>

                      <button
                        title="Delete"
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                        onClick={() => setDeletingProduct(p)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                      {deletingProduct && (
                        <DeleteProductModal
                          productName={deletingProduct.name}
                          onConfirm={handleDeleteConfirm}
                          onClose={() => setDeletingProduct(null)}
                        />
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      {isModalOpen && (
        <AddProductModal
          onClose={() => setIsModalOpen(false)}
          onSuccess={fetchProducts} // Only fetch after a successful add/edit
          product={editingProduct || undefined}
        />
      )}
    </div>
  );
}
