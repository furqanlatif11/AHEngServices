interface ClientCardProps {
  id: string;
  clientName: string;
  email?: string | null;
  city?: string | null;
  country?: string | null;
}

export function ClientCard({ clientName, email, city, country }: ClientCardProps) {
  // Generate initials from client name
  const initials = clientName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center gap-4 p-4 bg-gray-50/50 rounded-2xl hover:bg-gray-100/50 transition-colors">
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-white font-bold text-sm shadow-sm flex-shrink-0">
        {initials}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">
          {clientName}
        </p>
        {(city || country) && (
          <p className="text-xs text-gray-500">
            {[city, country].filter(Boolean).join(', ')}
          </p>
        )}
        {email && (
          <p className="text-xs text-gray-400 truncate mt-1">
            {email}
          </p>
        )}
      </div>
    </div>
  );
}