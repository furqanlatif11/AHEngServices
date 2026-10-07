import { Users, ArrowRight, MapPin } from "lucide-react";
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
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft">
            <Users size={18} className="text-brand" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-text">Clients</h2>
            <p className="num text-xs text-muted">{clients.length} clients</p>
          </div>
        </div>
        <Link
          href="/dashboard/clients"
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
        ) : clients.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No Clients"
            description="Start adding clients."
          />
        ) : (
          <div>
            {displayClients.slice(0, 5).map((c) => {
              const initials = c.clientName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);

              return (
                <div
                  key={c.id}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-canvas"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-700">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-text" title={c.clientName}>
                      {c.clientName}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-muted">
                      {!c.email && (
                        <MapPin size={12} className="flex-shrink-0" />
                      )}
                      <span className="truncate">
                        {c.email || [c.city, c.country].filter(Boolean).join(', ') || 'No details'}
                      </span>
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