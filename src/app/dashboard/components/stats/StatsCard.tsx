import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  colorScheme: "blue" | "green" | "purple" | "orange" | "indigo";
  loading?: boolean;
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  subtitle,
  colorScheme,
  loading,
}: StatsCardProps) {
  const colorSchemes = {
    blue: {
      bg: "from-blue-500 via-blue-600 to-indigo-600",
      glow: "shadow-blue-500/40",
      text: "text-blue-100",
    },
    green: {
      bg: "from-emerald-500 via-green-600 to-emerald-700",
      glow: "shadow-emerald-500/40",
      text: "text-emerald-100",
    },
    purple: {
      bg: "from-purple-500 via-fuchsia-600 to-indigo-700",
      glow: "shadow-purple-500/40",
      text: "text-purple-100",
    },
    orange: {
      bg: "from-orange-400 via-amber-500 to-red-500",
      glow: "shadow-orange-400/40",
      text: "text-orange-100",
    },
    indigo: {
      bg: "from-indigo-500 via-violet-600 to-blue-700",
      glow: "shadow-indigo-500/40",
      text: "text-indigo-100",
    },
  };

  const colors = colorSchemes[colorScheme];

  return (
    <div
      className={`
        relative rounded-2xl overflow-hidden 
        bg-gradient-to-br ${colors.bg} 
        p-6 shadow-lg ${colors.glow}
        hover:shadow-2xl hover:-translate-y-1 transition-all duration-300
      `}
    >
      {/* Decorative glass overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm opacity-10 group-hover:opacity-20 transition-all"></div>

      <div className="relative flex flex-col justify-between h-full">
        {/* Top Row */}
        <div className="flex items-start justify-between mb-6">
          <div className="relative">
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-inner`}
            >
              <Icon size={24} className="text-white" />
            </div>
          </div>

          {trend && (
            <div
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold ${
                trend.isPositive
                  ? "bg-white/20 text-green-100"
                  : "bg-white/20 text-red-100"
              } backdrop-blur-sm border border-white/10`}
            >
              {trend.isPositive ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              {trend.value}%
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-white/80 uppercase tracking-wider">
            {title}
          </p>
          <p className="text-4xl font-bold text-white drop-shadow-sm">
            {loading ? (
              <span className="inline-block w-24 h-10 bg-white/30 rounded animate-pulse"></span>
            ) : (
              value
            )}
          </p>
          {subtitle && (
            <p className="text-sm text-white/70 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
