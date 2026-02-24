"use client"

import { Checkbox } from "@/src/components/ui/checkbox"
import { updateChecklistItem } from "@/src/lib/logic"
import type { ChecklistItem, ChecklistCategory, ChecklistStatus } from "@/src/types"
import { CheckCircle2, Circle, AlertCircle, Clock } from "lucide-react"

interface ChecklistPanelProps {
  items: ChecklistItem[]
  category: ChecklistCategory
  onUpdate: () => void
}

const statusConfig: Record<
  ChecklistStatus,
  { label: string; color: string; bg: string; icon: typeof Circle }
> = {
  pendente: {
    label: "Pendente",
    color: "text-gray-500",
    bg: "bg-gray-100",
    icon: Circle,
  },
  em_andamento: {
    label: "Em Andamento",
    color: "text-blue-600",
    bg: "bg-blue-100",
    icon: Clock,
  },
  concluido: {
    label: "Concluído",
    color: "text-emerald-600",
    bg: "bg-emerald-100",
    icon: CheckCircle2,
  },
  bloqueado: {
    label: "Bloqueado",
    color: "text-red-600",
    bg: "bg-red-100",
    icon: AlertCircle,
  },
}

export function ChecklistPanel({
  items,
  category,
  onUpdate,
}: ChecklistPanelProps) {
  const categoryItems = items.filter((item) => item.category === category)

  if (categoryItems.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-sm text-gray-400">
          Checklist não disponível para este projeto.
        </p>
      </div>
    )
  }

  const completed = categoryItems.filter((item) => item.status === "concluido").length
  const progress = Math.round((completed / categoryItems.length) * 100)

  const handleToggle = (item: ChecklistItem) => {
    const newStatus: ChecklistStatus =
      item.status === "concluido" ? "pendente" : "concluido"
    updateChecklistItem(item.projectId, item.id, newStatus)
    onUpdate()
  }

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Progresso</span>
          <span className="text-sm font-bold text-gray-900">
            {completed}/{categoryItems.length}
          </span>
        </div>
        <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              progress === 100
                ? "bg-emerald-500"
                : progress >= 50
                ? "bg-indigo-500"
                : "bg-amber-400"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1.5">{progress}% concluído</p>
      </div>

      {/* Items */}
      <div className="space-y-2">
        {categoryItems.map((item) => {
          const cfg = statusConfig[item.status]
          const StatusIcon = cfg.icon
          const isDone = item.status === "concluido"

          return (
            <div
              key={item.id}
              className={`rounded-xl border p-4 transition-all ${
                isDone
                  ? "bg-emerald-50 border-emerald-200"
                  : item.status === "bloqueado"
                  ? "bg-red-50 border-red-200"
                  : "bg-white border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/30"
              }`}
            >
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={isDone}
                  onCheckedChange={() => handleToggle(item)}
                  className="mt-0.5 flex-shrink-0"
                  aria-label={`Marcar "${item.label}" como ${isDone ? "pendente" : "concluído"}`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <p
                      className={`text-sm font-medium leading-snug ${
                        isDone
                          ? "line-through text-gray-400"
                          : "text-gray-900"
                      }`}
                    >
                      {item.label}
                      {item.required && (
                        <span className="text-red-500 ml-1 text-xs">*</span>
                      )}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium flex-shrink-0 ${cfg.bg} ${cfg.color}`}
                    >
                      <StatusIcon className="h-3 w-3" />
                      {cfg.label}
                    </span>
                  </div>
                  {item.description && !isDone && (
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {completed < categoryItems.length && (
        <p className="text-xs text-gray-400 text-center">
          * Itens obrigatórios para avançar de estágio
        </p>
      )}
    </div>
  )
}
