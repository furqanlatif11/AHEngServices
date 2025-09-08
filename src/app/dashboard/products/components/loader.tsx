export function ProductsLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin"></div>
        <div className="w-16 h-16 border-4 border-t-blue-600 rounded-full animate-spin absolute top-0"></div>
      </div>
      <p className="text-gray-500 mt-4 font-medium">Loading products...</p>
    </div>
  )
}
