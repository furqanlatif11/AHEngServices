"use client";

import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle, RotateCw } from "lucide-react";
import AddProductModal from "./components/product-modal";
import ViewProductModal from "./components/view-product-modal";
import DeleteProductModal from "./components/delete-product-modal";
import ProductsHeader from "./components/productHeader";
import { ProductsLoader } from "./components/loader";
import { ProductsEmptyState } from "./components/productEmptyState";
import ProductsTable from "./components/ProductsTable";
import { ProductsCardGrid } from "./components/productCardGrid";
import { Product } from "@/types/products";
import {
  DashboardPage,
  DashboardPanel,
  DashboardState,
} from "../components/common/DashboardPrimitives";
import {
  DASHBOARD_QUERY_KEYS,
  useDashboardProducts,
} from "@/hooks/useDashboardResources";

const EMPTY_PRODUCTS: Product[] = [];

export default function ProductsPage() {
  const queryClient = useQueryClient();
  const productsQuery = useDashboardProducts();
  const products = productsQuery.data ?? EMPTY_PRODUCTS;
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [supplierFilter, setSupplierFilter] = useState<string>("");
  const [locationFilter, setLocationFilter] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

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
        queryClient.setQueryData<Product[]>(
          DASHBOARD_QUERY_KEYS.products,
          (current) =>
            current?.filter((product) => product.id !== deletingProduct.id),
        );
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

  const filteredProducts = products.filter((p) => {
    // search matches name or category text
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    // category filter if selected
    const matchesCategory =
      !categoryFilter || p.category === categoryFilter;
    // supplier filter if selected
    const matchesSupplier =
      !supplierFilter || p.supplier === supplierFilter;
    // location filter if selected
    const matchesLocation =
      !locationFilter || p.location === locationFilter;
    return matchesSearch && matchesCategory && matchesSupplier && matchesLocation;
  });

  const categories = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => {
      const c = p.category?.trim();
      if (c) s.add(c);
    });
    return Array.from(s).sort();
  }, [products]);

  const suppliers = useMemo(() => {
    const s = new Set<string>(["China", "Stock"]);
    products.forEach((p) => {
      const sup = p.supplier?.trim();
      if (sup) s.add(sup);
    });
    return Array.from(s).sort();
  }, [products]);

  const locations = useMemo(() => {
    const s = new Set<string>(["Office", "Workshop"]);
    products.forEach((p) => {
      const loc = p.location?.trim();
      if (loc) s.add(loc);
    });
    return Array.from(s).sort();
  }, [products]);

  return (
    <DashboardPage>
      <ProductsHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        categories={categories}
        supplierFilter={supplierFilter}
        onSupplierChange={setSupplierFilter}
        suppliers={suppliers}
        locationFilter={locationFilter}
        onLocationChange={setLocationFilter}
        locations={locations}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onAddProduct={handleAddProduct}
        products={products}
      />

      <DashboardPanel>
        {productsQuery.isLoading ? (
          <ProductsLoader viewMode={viewMode} />
        ) : productsQuery.error ? (
          <DashboardState
            icon={AlertCircle}
            title="Unable to load products"
            description={productsQuery.error.message}
            variant="error"
            action={
              <button
                type="button"
                onClick={() => void productsQuery.refetch()}
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-medium text-text hover:bg-canvas"
              >
                <RotateCw className="h-4 w-4" />
                Retry
              </button>
            }
          />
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
      </DashboardPanel>

      {isModalOpen && (
        <AddProductModal
          onClose={() => setIsModalOpen(false)}
          product={editingProduct || undefined}
          categories={categories}
          suppliers={suppliers}
          locations={locations}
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
    </DashboardPage>
  );
}
