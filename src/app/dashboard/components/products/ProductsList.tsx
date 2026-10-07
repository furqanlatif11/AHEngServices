import { Package, ArrowRight } from "lucide-react";
import { EmptyState } from "../common/EmptyState";
import { ItemCardSkeleton } from "../common/LoadingSkeletons";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  inStock: boolean;
}

interface ProductsListProps {
  products: Product[];
  loading: boolean;
  maxItems?: number; // Add this prop
  
}

export function ProductsList({ products, loading, maxItems = 5 }: ProductsListProps) {
  const displayProducts = maxItems ? products.slice(0, maxItems) : products;
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft">
            <Package size={18} className="text-brand" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-text">Products</h2>
            <p className="num text-xs text-muted">{products.length} items</p>
          </div>
        </div>
        <Link
          href="/dashboard/products"
          className="group flex items-center gap-1 text-[13px] font-medium text-brand transition-colors hover:text-brand/80"
        >
          View all{" "}
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <div className="p-2">
        {loading ? (
          <div className="space-y-3 p-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <ItemCardSkeleton key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No Products"
            description="Add products to your inventory."
          />
        ) : (
          <div>
            {displayProducts.slice(0, 5).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-canvas"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-soft text-sm font-semibold text-brand">
                    {p.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-text" title={p.name}>
                      {p.name}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {p.category || "Uncategorized"}
                    </p>
                  </div>
                </div>
                <div className="flex flex-shrink-0 flex-col items-end gap-1">
                  <p className="num text-sm font-semibold text-text">
                    {p.price.toLocaleString()}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      p.inStock
                        ? "bg-success-soft text-success"
                        : "bg-warning-soft text-warning"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        p.inStock ? "bg-success" : "bg-warning"
                      }`}
                    />
                    {p.inStock ? "In Stock" : "Out"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}