import { Check, AlertTriangle, Clock, MinusCircle } from "lucide-react"
import type { ReadinessStatus } from "@/src/types"

interface ReadinessBadgeProps {
  status: ReadinessStatus
  label: string
  expiresAt?: string
}

const config: Record<
  ReadinessStatus,
  {
    icon: typeof Check
    bg: string
    border: string
    iconColor: string
    textColor: string
    label: string
  }
> = {
  ok: {
    icon: Check,
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    iconColor: "text-emerald-600",
    textColor: "text-emerald-900",
    label: "OK",
  },
  vencido: {
    icon: AlertTriangle,
    bg: "bg-red-50",
    border: "border-red-200",
    iconColor: "text-red-600",
    textColor: "text-red-900",
    label: "Vencido",
  },
  pendente: {
    icon: Clock,
    bg: "bg-amber-50",
    border: "border-amber-200",
    iconColor: "text-amber-600",
    textColor: "text-amber-900",
    label: "Pendente",
  },
  nao_se_aplica: {
    icon: MinusCircle,
    bg: "bg-gray-50",
    border: "border-gray-200",
    iconColor: "text-gray-400",
    textColor: "text-gray-600",
    label: "N/A",
  },
}

export function ReadinessBadge({ status, label }: ReadinessBadgeProps) {
  const c = config[status]
  const Icon = c.icon

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${c.bg} ${c.border}`}
    >
      <div
        className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
          status === "ok"
            ? "bg-emerald-100"
            : status === "vencido"
            ? "bg-red-100"
            : status === "pendente"
            ? "bg-amber-100"
            : "bg-gray-100"
        }`}
      >
        <Icon className={`h-4 w-4 ${c.iconColor}`} />
      </div>
      <span className={`text-sm font-medium flex-1 min-w-0 truncate ${c.textColor}`}>
        {label}
      </span>
      <span
        className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
          status === "ok"
            ? "bg-emerald-200 text-emerald-800"
            : status === "vencido"
            ? "bg-red-200 text-red-800"
            : status === "pendente"
            ? "bg-amber-200 text-amber-800"
            : "bg-gray-200 text-gray-600"
        }`}
      >
        {c.label}
      </span>
    </div>
  )
}
