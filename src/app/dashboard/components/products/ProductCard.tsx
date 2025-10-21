interface ProductCardProps {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  inStock: boolean;
}

export function ProductCard({ name, category, price, inStock }: ProductCardProps) {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-medium ${
          inStock ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-medium text-gray-900 text-sm">{name}</p>
          <p className="text-xs text-gray-500">{category || 'Uncategorized'}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-gray-900">
          PKR {price.toLocaleString()}
        </p>
        <p className={`text-xs ${inStock ? 'text-green-600' : 'text-red-600'}`}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </p>
      </div>
    </div>
  );
}