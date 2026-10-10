import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface DashboardPageProps {
  children: ReactNode;
  className?: string;
}

export function DashboardPage({ children, className = "" }: DashboardPageProps) {
  return (
    <div className={`mx-auto w-full max-w-[1600px] space-y-6 ${className}`}>
      {children}
    </div>
  );
}

interface DashboardPageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
}

export function DashboardPageHeader({
  title,
  description,
  eyebrow,
  actions,
}: DashboardPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}

interface DashboardPanelProps {
  children: ReactNode;
  title?: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function DashboardPanel({
  children,
  title,
  description,
  actions,
  className = "",
  contentClassName = "",
}: DashboardPanelProps) {
  return (
    <section
      className={`overflow-hidden rounded-2xl border border-line bg-surface shadow-sm ${className}`}
    >
      {(title || description || actions) && (
        <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            {title && (
              <h2 className="text-base font-semibold text-text">{title}</h2>
            )}
            {description && (
              <p className="mt-1 text-sm text-muted">{description}</p>
            )}
          </div>
          {actions && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      )}
      <div className={contentClassName}>{children}</div>
    </section>
  );
}

interface DashboardTableSkeletonProps {
  label: string;
  rows?: number;
  columns?: number;
}

export function DashboardTableSkeleton({
  label,
  rows = 5,
  columns = 5,
}: DashboardTableSkeletonProps) {
  return (
    <div
      className="overflow-x-auto rounded-2xl border border-line bg-surface"
      role="status"
      aria-label={`Loading ${label}`}
    >
      <table className="w-full min-w-[640px] table-fixed" aria-hidden="true">
        <thead>
          <tr className="border-b border-line bg-canvas">
            {Array.from({ length: columns }, (_, index) => (
              <th key={index} className="px-5 py-4">
                <div className="h-3 w-3/4 animate-pulse rounded bg-line motion-reduce:animate-none" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {Array.from({ length: rows }, (_, rowIndex) => (
            <tr key={rowIndex}>
              {Array.from({ length: columns }, (_, columnIndex) => (
                <td key={columnIndex} className="px-5 py-4">
                  <div
                    className={`h-3 animate-pulse rounded bg-line motion-reduce:animate-none ${
                      columnIndex === 0 ? "w-4/5" : "w-2/3"
                    }`}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <span className="sr-only">Loading {label}</span>
    </div>
  );
}

interface DashboardStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  variant?: "empty" | "error";
  className?: string;
}

export function DashboardState({
  icon: Icon,
  title,
  description,
  action,
  variant = "empty",
  className = "",
}: DashboardStateProps) {
  const isError = variant === "error";

  return (
    <div
      className={`flex flex-col items-center px-5 py-12 text-center ${className}`}
      role={isError ? "alert" : "status"}
    >
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border ${
          isError
            ? "border-rose-100 bg-rose-50 text-rose-600"
            : "border-line bg-canvas text-muted"
        }`}
      >
        <Icon size={22} aria-hidden="true" />
      </div>
      <h2 className="text-base font-semibold text-text">{title}</h2>
      {description && (
        <p className="mt-1 max-w-md text-sm leading-6 text-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
