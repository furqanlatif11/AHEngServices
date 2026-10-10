import { PackageSearch } from "lucide-react";
import { DashboardState } from "../../components/common/DashboardPrimitives";

interface ProductsEmptyStateProps {
  searchQuery: string
  onAddProduct: () => void   // ✅ add this line
}

export function ProductsEmptyState({ searchQuery, onAddProduct }: ProductsEmptyStateProps) {
  return (
    <DashboardState
      icon={PackageSearch}
      title={searchQuery ? "No matching products" : "No products yet"}
      description={
        searchQuery
          ? `No products match "${searchQuery}". Try adjusting the search or filters.`
          : "Add a product to start building your inventory."
      }
      action={
        !searchQuery && (
          <button
            onClick={onAddProduct}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
          >
            Add Product
          </button>
        )
      }
    />
  )
}
