export function QuotationSkeleton() {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-5 bg-gray-200 rounded-lg w-32"></div>
        <div className="h-8 w-8 bg-gray-200 rounded-lg"></div>
      </div>
      <div className="flex justify-between items-center mb-3">
        <div className="h-7 bg-gray-200 rounded-lg w-28"></div>
        <div className="h-6 w-6 bg-gray-200 rounded-full"></div>
      </div>
      <div className="h-4 bg-gray-200 rounded w-16 mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="h-4 bg-gray-200 rounded w-24"></div>
        <div className="h-4 bg-gray-200 rounded w-20"></div>
      </div>
    </div>
  );
}

export function ProductSkeleton() {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-50/50 rounded-xl animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-200 rounded-xl"></div>
        <div>
          <div className="h-4 bg-gray-200 rounded w-28 mb-1"></div>
          <div className="h-3 bg-gray-200 rounded w-20"></div>
        </div>
      </div>
      <div className="h-4 bg-gray-200 rounded w-16"></div>
    </div>
  );
}

export function ClientSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 animate-pulse">
      <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
      <div className="flex-1 min-w-0">
        <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-24"></div>
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm animate-pulse">
      <div className="flex items-start justify-between mb-6">
        <div className="h-12 w-12 bg-gray-200 rounded-2xl"></div>
        <div className="h-6 w-20 bg-gray-200 rounded-lg"></div>
      </div>
      <div className="h-10 bg-gray-200 rounded-lg w-32 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-24"></div>
    </div>
  );
}

export function QuotationCardSkeleton() {
  return (
    <div className="flex animate-pulse items-center justify-between gap-4 rounded-lg border-l-2 border-line px-4 py-3.5">
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-line"></div>
        <div className="space-y-2">
          <div className="h-3 w-20 rounded bg-line"></div>
          <div className="h-4 w-36 rounded bg-line"></div>
        </div>
      </div>
      <div className="hidden h-4 w-16 rounded bg-line md:block"></div>
      <div className="hidden h-4 w-24 rounded bg-line sm:block"></div>
      <div className="h-6 w-20 rounded-full bg-line"></div>
    </div>
  );
}

export function ItemCardSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-3 rounded-lg px-3 py-3">
      <div className="h-9 w-9 flex-shrink-0 rounded-lg bg-line"></div>
      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-line"></div>
        <div className="h-3 w-1/2 rounded bg-line"></div>
      </div>
    </div>
  );
}