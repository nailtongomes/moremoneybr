import { formatRelativeTime } from "@/src/lib/utils"
import {
  TrendingUp,
  CheckSquare,
  FileText,
  MessageSquare,
  AlertCircle,
} from "lucide-react"
import type { LogEvent, LogCategory } from "@/src/types"

interface LogTimelineProps {
  events: LogEvent[]
}

const categoryConfig: Record<
  LogCategory,
  {
    icon: typeof TrendingUp
    bg: string
    iconColor: string
    dot: string
  }
> = {
  stage_change: {
    icon: TrendingUp,
    bg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    dot: "bg-indigo-500",
  },
  checklist: {
    icon: CheckSquare,
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    dot: "bg-emerald-500",
  },
  document: {
    icon: FileText,
    bg: "bg-violet-50",
    iconColor: "text-violet-600",
    dot: "bg-violet-500",
  },
  comment: {
    icon: MessageSquare,
    bg: "bg-gray-50",
    iconColor: "text-gray-600",
    dot: "bg-gray-400",
  },
  alert: {
    icon: AlertCircle,
    bg: "bg-amber-50",
    iconColor: "text-amber-600",
    dot: "bg-amber-500",
  },
}

export function LogTimeline({ events }: LogTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-sm text-gray-400">
          Nenhuma atividade registrada ainda.
        </p>
      </div>
    )
  }

  const sortedEvents = [...events].sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-100" />

      <div className="space-y-5">
        {sortedEvents.map((event) => {
          const cfg = categoryConfig[event.category]
          const Icon = cfg.icon

          return (
            <div key={event.id} className="flex gap-4 relative">
              {/* Icon circle */}
              <div
                className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bg}`}
              >
                <Icon className={`h-4.5 w-4.5 ${cfg.iconColor}`} style={{ width: "18px", height: "18px" }} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pt-1.5">
                <p className="text-sm font-medium text-gray-900 leading-snug">
                  {event.action}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-medium text-gray-600">
                    {event.actor}
                  </span>
                  <span className="text-gray-300">·</span>
                  <span className="text-xs text-gray-400">
                    {formatRelativeTime(event.timestamp)}
                  </span>
                </div>
                {event.details && (
                  <p className="text-xs text-gray-500 mt-1.5 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                    {event.details}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
