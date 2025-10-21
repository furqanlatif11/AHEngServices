import { Plus, FileText, Package, Users, ShoppingCart  } from "lucide-react";
import Link from "next/link";

export function QuickActionsBar() {
  const actions = [
    {
      href: "/dashboard/quotations/create-quotation",
      icon: FileText,
      label: "New Quote",
      accent: "blue"
    },
    {
      href: "/dashboard/products",
      icon: Package,
      label: "Add Product",
      accent: "emerald"
    },
    {
      href: "/dashboard/clients",
      icon: Users,
      label: "New Client",
      accent: "purple"
    },
    {
      href: "/dashboard/purchase-orders",
      icon: ShoppingCart,
      label: "Add Purchase Order",
      accent: "slate"
    }
  ];

  const accentClasses: Record<string, string> = {
    blue: "bg-blue-600/10 text-blue-600 ring-blue-500/30 hover:ring-blue-400/40",
    emerald: "bg-emerald-600/10 text-emerald-600 ring-emerald-500/30 hover:ring-emerald-400/40",
    purple: "bg-purple-600/10 text-purple-600 ring-purple-500/30 hover:ring-purple-400/40",
    slate: "bg-slate-600/10 text-slate-600 ring-slate-500/30 hover:ring-slate-400/40"
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200/70 rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide flex items-center gap-2">
          <Plus size={18} className="text-blue-600" />
          Quick Actions
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map(({ href, icon: Icon, label, accent }) => (
          <Link key={href} href={href}>
            <div
              className={`
                group relative flex flex-col items-center justify-center
                gap-3 p-5 rounded-xl border border-gray-100/80
                bg-white hover:bg-gray-50 shadow-sm hover:shadow-md
                hover:-translate-y-[3px] transition-all duration-200
              `}
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-full ring-2 ${accentClasses[accent]} transition-all`}
              >
                <Icon size={22} />
              </div>
              <span className="text-sm font-medium text-gray-800 group-hover:text-gray-900 tracking-tight">
                {label}
              </span>
              <div className="absolute inset-0 rounded-xl ring-1 ring-transparent group-hover:ring-gray-200/70 transition-all"></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
