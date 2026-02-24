"use client"

import { AlertTriangle, ChevronRight, ShieldAlert } from "lucide-react"

interface AlertBannerProps {
  pendingCount: number
  expiredCount: number
  onViewDetails?: () => void
}

export function AlertBanner({
  pendingCount,
  expiredCount,
  onViewDetails,
}: AlertBannerProps) {
  const totalIssues = pendingCount + expiredCount
  if (totalIssues === 0) return null

  return (
    <div
      role="alert"
      aria-live="polite"
      className="relative overflow-hidden rounded-2xl border border-amber-200"
      style={{
        background: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 50%, #fde68a 100%)",
      }}
    >
      {/* Left accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-amber-400 to-orange-500 rounded-l-2xl" />

      <div className="flex items-center justify-between px-5 py-4 pl-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
          </div>
          <div>
            <p className="font-semibold text-amber-900 text-sm">
              Atenção: Pendências na prontidão institucional
            </p>
            <p className="text-xs text-amber-700 mt-0.5">
              {expiredCount > 0 && (
                <span>
                  <span className="font-bold">{expiredCount}</span>{" "}
                  certidão{expiredCount !== 1 ? "ões" : ""} vencida
                  {expiredCount !== 1 ? "s" : ""}
                </span>
              )}
              {expiredCount > 0 && pendingCount > 0 && " · "}
              {pendingCount > 0 && (
                <span>
                  <span className="font-bold">{pendingCount}</span>{" "}
                  documento{pendingCount !== 1 ? "s" : ""} pendente
                  {pendingCount !== 1 ? "s" : ""}
                </span>
              )}
              {" "}— bloqueiam participação em editais
            </p>
          </div>
        </div>

        {onViewDetails && (
          <button
            onClick={onViewDetails}
            className="flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white/70 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-white transition-colors flex-shrink-0"
          >
            Ver pendências
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}
