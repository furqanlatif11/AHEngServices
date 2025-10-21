import { Users, ArrowUpRight } from "lucide-react";
import { EmptyState } from "../common/EmptyState";
import { ItemCardSkeleton } from "../common/LoadingSkeletons";
import Link from "next/link";

interface Client {
  id: string;
  clientName: string;
  email?: string | null;
  city?: string | null;
  country?: string | null;
}

interface ClientsListProps {
  clients: Client[];
  loading: boolean;
  maxItems?: number; // Add this prop
}

export function ClientsList({ clients, loading, maxItems= 5 }: ClientsListProps) {
  const displayClients = maxItems ? clients.slice(0, maxItems) : clients;
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b bg-purple-600 border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-50 rounded-lg">
            <Users size={18} className="text-purple-600" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Clients</h2>
            <p className="text-xs text-white">{clients.length} clients</p>
          </div>
        </div>
        <Link 
          href="/dashboard/clients"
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
        ) : clients.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No Clients"
            description="Start adding clients."
          />
        ) : (
          <div className="space-y-2">
            {displayClients.slice(0, 5).map((c) => {
              const initials = c.clientName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);

              return (
                <div key={c.id} className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white font-bold text-sm flex-shrink-0">
                    {initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{c.clientName}</p>
                    <p className="text-xs text-gray-500 truncate">
                      {c.email || [c.city, c.country].filter(Boolean).join(', ') || 'No details'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}