import Link from "next/link"
import { formatCurrency, formatDate, daysUntilDeadline } from "@/src/lib/utils"
import { Calendar, DollarSign, AlertTriangle, TrendingUp, Clock } from "lucide-react"
import type { Project, RiskLevel } from "@/src/types"

interface ProjectCardProps {
  project: Project
}

const riskConfig: Record<
  RiskLevel,
  { border: string; badge: string; icon: typeof AlertTriangle | null; label: string }
> = {
  alto: {
    border: "border-l-red-500",
    badge: "bg-red-100 text-red-700 border-red-200",
    icon: AlertTriangle,
    label: "Risco Alto",
  },
  medio: {
    border: "border-l-amber-400",
    badge: "bg-amber-100 text-amber-700 border-amber-200",
    icon: Clock,
    label: "Risco Médio",
  },
  baixo: {
    border: "border-l-emerald-500",
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    icon: null,
    label: "Risco Baixo",
  },
}

const thematicPills: Record<string, string> = {
  infraestrutura: "bg-blue-100 text-blue-700",
  "saúde": "bg-rose-100 text-rose-700",
  "educação": "bg-violet-100 text-violet-700",
  "meio ambiente": "bg-emerald-100 text-emerald-700",
  esporte: "bg-orange-100 text-orange-700",
}

export function ProjectCard({ project }: ProjectCardProps) {
  const riskLevel = project.riskLevel || "baixo"
  const risk = riskConfig[riskLevel]
  const RiskIcon = risk.icon
  const days = daysUntilDeadline(project.deadline)
  const isUrgent = days <= 10 && days >= 0
  const thematicPill = thematicPills[project.thematicArea] ?? "bg-slate-100 text-slate-700"

  return (
    <Link href={`/projects/${project.id}`}>
      <div
        className={`group rounded-2xl border border-gray-200 border-l-4 ${risk.border} bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden cursor-pointer`}
      >
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-sm text-gray-900 leading-snug line-clamp-2 group-hover:text-indigo-700 transition-colors mb-2.5">
            {project.title}
          </h3>

          {/* Badges */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border ${thematicPill}`}>
              {project.thematicArea}
            </span>
            <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${risk.badge}`}>
              {RiskIcon && <RiskIcon className="h-3 w-3" />}
              {risk.label}
            </span>
          </div>

          {/* Info */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <DollarSign className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="font-medium text-gray-700">
                {formatCurrency(project.estimatedValue)}
              </span>
            </div>
            <div
              className={`flex items-center gap-2 text-xs ${
                isUrgent ? "text-red-600 font-semibold" : "text-gray-500"
              }`}
            >
              <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
              <span>
                {days < 0
                  ? "Prazo vencido"
                  : `${formatDate(project.deadline)} · ${days} dias`}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom accent for high risk */}
        {riskLevel === "alto" && (
          <div className="bg-red-50 border-t border-red-100 px-4 py-1.5">
            <p className="text-xs text-red-600 font-medium flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              Ação urgente necessária
            </p>
          </div>
        )}
      </div>
    </Link>
  )
}
