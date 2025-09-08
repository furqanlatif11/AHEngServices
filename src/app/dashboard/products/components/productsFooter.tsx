interface ProductsFooterProps {
  filteredCount: number
  totalCount: number
  searchQuery?: string
}

export function ProductsFooter({ filteredCount, totalCount, searchQuery }: ProductsFooterProps) {
  if (totalCount === 0) return null

  return (
    <div className="mt-6 text-center">
      <p className="text-gray-600">
        Showing <span className="font-semibold text-gray-900">{filteredCount}</span> of{" "}
        <span className="font-semibold text-gray-900">{totalCount}</span> products
        {searchQuery && (
          <span>
            {" "}
            matching &quot;<span className="font-semibold text-blue-600">{searchQuery}</span>&quot;
          </span>
        )}
      </p>
    </div>
  )
}
