import { DashboardTableSkeleton } from "../../components/common/DashboardPrimitives";

export function ProductsLoader({
  viewMode,
}: {
  viewMode: "table" | "cards";
}) {
  if (viewMode === "table") {
    return <DashboardTableSkeleton label="products" columns={6} />;
  }

  return (
    <div
      className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3"
      role="status"
      aria-label="Loading products"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="rounded-xl border border-line p-5"
          aria-hidden="true"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="h-11 w-11 animate-pulse rounded-xl bg-line motion-reduce:animate-none" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-line motion-reduce:animate-none" />
          </div>
          <div className="space-y-3">
            <div className="h-3 w-full animate-pulse rounded bg-line motion-reduce:animate-none" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-line motion-reduce:animate-none" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading products</span>
    </div>
  );
}
