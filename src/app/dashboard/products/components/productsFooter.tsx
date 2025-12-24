interface ProductsFooterProps {
  filteredCount: number;
  totalCount: number;
  searchQuery?: string;
}

export function ProductsFooter({
  filteredCount,
  totalCount,
  searchQuery,
}: ProductsFooterProps) {
  if (totalCount === 0) return null;

  return (
    <div className=" text-center">
      <p className="text-gray-600">
        <span className="font-semibold text-blue-600">{totalCount}</span> items found
        {searchQuery && (
          <span>
            {" "}
            matching &quot;
            <span className="font-semibold text-blue-600">{searchQuery}</span>
            &quot;
          </span>
        )}
      </p>
    </div>
  );
}
