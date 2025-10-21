import { Package, ArrowUpRight } from "lucide-react";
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
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="flex items-center bg-green-600 justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3 ">
          <div className="p-2 bg-green-50 rounded-lg">
            <Package size={18} className="text-green-600" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Products</h2>
            <p className="text-xs text-white">{products.length} items</p>
          </div>
        </div>
        <Link 
          href="/dashboard/products"
          className="flex items-center gap-1 text-xs font-semibold text-white"
        >
          View All <ArrowUpRight size={12} />
        </Link>
      </div>

      <div className="p-4">
        {loading ? (
          <div className="space-y-3">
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
          <div className="space-y-2">
            {displayProducts.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                    p.inStock ? 'bg-green-500' : 'bg-gray-400'
                  }`}>
                    {p.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.category || 'Uncategorized'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">
                    {p.price.toLocaleString()}
                  </p>
                  <span className={`text-xs font-medium ${
                    p.inStock ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {p.inStock ? 'In Stock' : 'Out'}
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