// components/productEmptyState.tsx

interface ProductsEmptyStateProps {
  searchQuery: string
  onAddProduct: () => void   // ✅ add this line
}

export function ProductsEmptyState({ searchQuery, onAddProduct }: ProductsEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <p className="text-gray-500 mb-4">
        No products found {searchQuery ? `for "${searchQuery}"` : ""}
      </p>
      <button
        onClick={onAddProduct}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        Add Product
      </button>
    </div>
  )
}
