import { ScoreBadge } from "@/src/components/shared/ScoreBadge"
import { formatCurrency, daysUntilDeadline } from "@/src/lib/utils"
import {
  Hammer,
  HeartPulse,
  GraduationCap,
  Leaf,
  Dumbbell,
  Building2,
  Calendar,
  Zap,
  ArrowRight,
} from "lucide-react"
import type { Opportunity, EffortLevel } from "@/src/types"

interface OpportunityCardProps {
  opportunity: Opportunity
  onClick?: () => void
}

const thematicConfig: Record<
  string,
  { icon: typeof Hammer; bg: string; iconColor: string; border: string; pill: string }
> = {
  infraestrutura: {
    icon: Hammer,
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
    border: "border-l-blue-500",
    pill: "bg-blue-100 text-blue-800",
  },
  "saúde": {
    icon: HeartPulse,
    bg: "bg-rose-50",
    iconColor: "text-rose-600",
    border: "border-l-rose-500",
    pill: "bg-rose-100 text-rose-800",
  },
  "educação": {
    icon: GraduationCap,
    bg: "bg-violet-50",
    iconColor: "text-violet-600",
    border: "border-l-violet-500",
    pill: "bg-violet-100 text-violet-800",
  },
  "meio ambiente": {
    icon: Leaf,
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    border: "border-l-emerald-500",
    pill: "bg-emerald-100 text-emerald-800",
  },
  esporte: {
    icon: Dumbbell,
    bg: "bg-orange-50",
    iconColor: "text-orange-600",
    border: "border-l-orange-500",
    pill: "bg-orange-100 text-orange-800",
  },
}

const defaultThematic = {
  icon: Building2,
  bg: "bg-slate-50",
  iconColor: "text-slate-600",
  border: "border-l-slate-400",
  pill: "bg-slate-100 text-slate-700",
}

const effortLabels: Record<EffortLevel, string> = {
  baixo: "Baixo",
  medio: "Médio",
  alto: "Alto",
}

const effortColors: Record<EffortLevel, string> = {
  baixo: "bg-emerald-100 text-emerald-700",
  medio: "bg-amber-100 text-amber-700",
  alto: "bg-red-100 text-red-700",
}

export function OpportunityCard({ opportunity, onClick }: OpportunityCardProps) {
  const days = daysUntilDeadline(opportunity.deadline)
  const isCritical = days <= 7 && days >= 0
  const isUrgent = days <= 15 && days >= 0
  const isExpired = days < 0

  const thematic = thematicConfig[opportunity.thematicArea] ?? defaultThematic
  const Icon = thematic.icon

  const deadlineColor = isExpired
    ? "text-red-700 bg-red-100"
    : isCritical
    ? "text-red-600 bg-red-50"
    : isUrgent
    ? "text-amber-700 bg-amber-50"
    : "text-gray-600 bg-gray-100"

  const deadlineText = isExpired
    ? "Prazo vencido"
    : `${days} ${days === 1 ? "dia" : "dias"}`

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      aria-label={`Oportunidade: ${opportunity.title}`}
      className={`group relative cursor-pointer rounded-2xl border border-gray-200 border-l-4 ${thematic.border} bg-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden`}
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-9 h-9 rounded-xl ${thematic.bg} flex items-center justify-center flex-shrink-0`}>
            <Icon className={`h-4.5 w-4.5 ${thematic.iconColor}`} style={{ width: "18px", height: "18px" }} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 leading-snug line-clamp-2 text-sm group-hover:text-indigo-700 transition-colors">
              {opportunity.title}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5 truncate">
              {opportunity.source}
            </p>
          </div>
          {opportunity.matchScore !== undefined && (
            <ScoreBadge score={opportunity.matchScore} size="sm" />
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${thematic.pill}`}>
            {opportunity.thematicArea}
          </span>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${effortColors[opportunity.effortLevel]}`}>
            <Zap className="h-2.5 w-2.5 mr-1" />
            {effortLabels[opportunity.effortLevel]}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400">Valor máximo</p>
            <p className="text-sm font-bold text-gray-800">
              {formatCurrency(opportunity.estimatedValue)}
            </p>
          </div>
          <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${deadlineColor}`}>
            <Calendar className="h-3 w-3" />
            {deadlineText}
          </div>
        </div>
      </div>

      {/* Hover arrow */}
      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight className="h-4 w-4 text-indigo-400" />
      </div>
    </div>
  )
}
