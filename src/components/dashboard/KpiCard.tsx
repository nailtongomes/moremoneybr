import type { LucideIcon } from "lucide-react"

interface KpiCardProps {
  label: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  color?: "blue" | "violet" | "amber" | "emerald" | "rose"
}

const colorMap = {
  blue: {
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    icon: "text-blue-600",
    accent: "bg-blue-500",
    value: "text-blue-900",
  },
  violet: {
    bg: "bg-violet-50",
    iconBg: "bg-violet-100",
    icon: "text-violet-600",
    accent: "bg-violet-500",
    value: "text-violet-900",
  },
  amber: {
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    icon: "text-amber-600",
    accent: "bg-amber-500",
    value: "text-amber-900",
  },
  emerald: {
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    icon: "text-emerald-600",
    accent: "bg-emerald-500",
    value: "text-emerald-900",
  },
  rose: {
    bg: "bg-rose-50",
    iconBg: "bg-rose-100",
    icon: "text-rose-600",
    accent: "bg-rose-500",
    value: "text-rose-900",
  },
}

export function KpiCard({
  label,
  value,
  subtitle,
  icon: Icon,
  color = "blue",
}: KpiCardProps) {
  const c = colorMap[color]

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/60 ${c.bg} p-5 shadow-sm hover:shadow-md transition-shadow`}
    >
      {/* Top accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${c.accent} rounded-t-2xl`} />

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
            {label}
          </p>
          <p className={`text-3xl font-bold tracking-tight ${c.value}`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1 truncate">{subtitle}</p>
          )}
        </div>

        {Icon && (
          <div className={`w-11 h-11 rounded-xl ${c.iconBg} flex items-center justify-center flex-shrink-0`}>
            <Icon className={`h-5 w-5 ${c.icon}`} />
          </div>
        )}
      </div>
    </div>
  )
}
