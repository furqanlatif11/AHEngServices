"use client";

import { useEffect, useState } from "react";
import AddProductModal from "./components/product-modal";
import ViewProductModal from "./components/view-product-modal";
import DeleteProductModal from "./components/delete-product-modal";
import ProductsHeader from "./components/productHeader";
import { ProductsLoader } from "./components/loader";
import { ProductsEmptyState } from "./components/productEmptyState";
import ProductsTable from "./components/ProductsTable";
import { ProductsCardGrid } from "./components/productCardGrid";
import { ProductsFooter } from "./components/productsFooter";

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
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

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

function handleAddProduct() {
  setEditingProduct(null); // ensure fresh add
  setIsModalOpen(true);    // open modal
}

  const handleDeleteConfirm = async () => {
    if (!deletingProduct) return;
    try {
      const res = await fetch(`/api/products/${deletingProduct.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deletingProduct.id));
        alert("Product deleted successfully");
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

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
  );

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        <ProductsHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onAddProduct={handleAddProduct}
          products={products} // 🔹 pass products here
        />

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {isLoading ? (
            <ProductsLoader />
          ) : filteredProducts.length === 0 ? (
            <ProductsEmptyState
              searchQuery={searchQuery}
              onAddProduct={() => {
                setEditingProduct(null);
                setIsModalOpen(true);
              }}
            />
          ) : viewMode === "table" ? (
            <ProductsTable
              products={filteredProducts}
              onView={setViewingProduct}
              onEdit={(p) => {
                setEditingProduct(p);
                setIsModalOpen(true);
              }}
              onDelete={setDeletingProduct}
            />
          ) : (
            <ProductsCardGrid
              products={filteredProducts}
              onView={setViewingProduct}
              onEdit={(p) => {
                setEditingProduct(p);
                setIsModalOpen(true);
              }}
              onDelete={setDeletingProduct}
            />
          )}
        </div>

        {!isLoading && filteredProducts.length > 0 && (
          <ProductsFooter
            filteredCount={filteredProducts.length}
            totalCount={products.length}
            searchQuery={searchQuery}
          />
        )}
      </div>

      {isModalOpen && (
        <AddProductModal
          onClose={() => setIsModalOpen(false)}
          onSuccess={fetchProducts}
          product={editingProduct || undefined}
        />
      )}

      {viewingProduct && (
        <ViewProductModal
          product={viewingProduct}
          onClose={() => setViewingProduct(null)}
        />
      )}

      {deletingProduct && (
        <DeleteProductModal
          productName={deletingProduct.name}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingProduct(null)}
        />
      )}
    </div>
  );
}
