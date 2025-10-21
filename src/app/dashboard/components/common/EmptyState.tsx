import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionLink?: string;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, actionLink }: EmptyStateProps) {
  return (
    <div className="text-center py-16">
      <div className="relative inline-block mb-6">
        <div className="absolute inset-0 bg-gray-200 blur-2xl opacity-50 rounded-full"></div>
        <div className="relative p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl">
          <Icon size={48} className="text-gray-400" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 mb-6 max-w-sm mx-auto">{description}</p>
      {actionLabel && actionLink && (
        <a 
          href={actionLink}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-500/30"
        >
          {actionLabel}
        </a>
      )}
    </div>
  );
}