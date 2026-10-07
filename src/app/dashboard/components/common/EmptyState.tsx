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
    <div className="px-4 py-10 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-canvas">
        <Icon size={22} className="text-muted" />
      </div>
      <h3 className="mb-1 text-[15px] font-semibold text-text">{title}</h3>
      <p className="mx-auto mb-5 max-w-sm text-[13px] text-muted">{description}</p>
      {actionLabel && actionLink && (
        <a
          href={actionLink}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand/90"
        >
          {actionLabel}
        </a>
      )}
    </div>
  );
}