"use client"

import Link from "next/link"
import { useData } from "@/src/hooks/useData"
import { KpiCard } from "@/src/components/dashboard/KpiCard"
import { AlertBanner } from "@/src/components/dashboard/AlertBanner"
import { ReadinessBadge } from "@/src/components/shared/ReadinessBadge"
import { formatCurrency, formatDate, daysUntilDeadline } from "@/src/lib/utils"
import {
  Target,
  FolderKanban,
  Clock,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react"
import type { ProjectStage } from "@/src/types"

const stageLabels: Record<ProjectStage, string> = {
  identificada: "Identificada",
  qualificada: "Qualificada",
  em_elaboracao: "Em Elaboração",
  submetida: "Submetida",
  aprovada: "Aprovada",
  reprovada: "Reprovada",
}

const stageColors: Record<string, string> = {
  identificada: "bg-gray-200",
  qualificada: "bg-blue-300",
  em_elaboracao: "bg-indigo-400",
  submetida: "bg-violet-500",
  aprovada: "bg-emerald-500",
}

const stageDots: Record<string, string> = {
  identificada: "bg-gray-500",
  qualificada: "bg-blue-500",
  em_elaboracao: "bg-indigo-600",
  submetida: "bg-violet-600",
  aprovada: "bg-emerald-600",
}

const stageBadges: Record<string, string> = {
  identificada: "bg-gray-100 text-gray-700",
  qualificada: "bg-blue-100 text-blue-800",
  em_elaboracao: "bg-indigo-100 text-indigo-800",
  submetida: "bg-violet-100 text-violet-800",
  aprovada: "bg-emerald-100 text-emerald-800",
  reprovada: "bg-red-100 text-red-800",
}

export default function DashboardPage() {
  const { entityProfile, opportunities, projects, loading } = useData()

  if (loading || !entityProfile) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-64 bg-gray-200 rounded-xl" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-2xl" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-64 bg-gray-100 rounded-2xl" />
          <div className="h-64 bg-gray-100 rounded-2xl lg:col-span-2" />
        </div>
      </div>
    )
  }

  // KPI computations
  const openOpportunities = opportunities.filter((o) => o.status === "aberta")
  const totalValue = openOpportunities.reduce((sum, o) => sum + o.estimatedValue, 0)
  const activeProjects = projects.filter((p) => p.stage !== "reprovada")
  const urgentDeadlines = projects.filter(
    (p) =>
      p.stage !== "aprovada" &&
      p.stage !== "reprovada" &&
      daysUntilDeadline(p.deadline) <= 15 &&
      daysUntilDeadline(p.deadline) >= 0
  )
  const approvedCount = projects.filter((p) => p.stage === "aprovada").length
  const conversionRate =
    projects.length > 0
      ? Math.round((approvedCount / projects.length) * 100)
      : 0

  const projectsByStage = projects.reduce((acc, p) => {
    acc[p.stage] = (acc[p.stage] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 5)

  const pendingDocs = entityProfile.readinessDocuments.filter(
    (d) => d.status === "pendente"
  )
  const expiredDocs = entityProfile.readinessDocuments.filter(
    (d) => d.status === "vencido"
  )
  const okDocs = entityProfile.readinessDocuments.filter(
    (d) => d.status === "ok"
  )

  const readinessScore = Math.round(
    (okDocs.length / entityProfile.readinessDocuments.length) * 100
  )

  const funnelStages: ProjectStage[] = [
    "identificada",
    "qualificada",
    "em_elaboracao",
    "submetida",
    "aprovada",
  ]
  const maxFunnelCount = Math.max(
    ...funnelStages.map((s) => projectsByStage[s] || 0),
    1
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Funil de captação · {entityProfile.name}
        </p>
      </div>

      {/* Alert */}
      {(pendingDocs.length > 0 || expiredDocs.length > 0) && (
        <AlertBanner
          pendingCount={pendingDocs.length}
          expiredCount={expiredDocs.length}
        />
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Oportunidades Abertas"
          value={openOpportunities.length}
          subtitle={formatCurrency(totalValue) + " mapeado"}
          icon={Target}
          color="blue"
        />
        <KpiCard
          label="Projetos Ativos"
          value={activeProjects.length}
          subtitle={`${projectsByStage.em_elaboracao || 0} em elaboração`}
          icon={FolderKanban}
          color="violet"
        />
        <KpiCard
          label="Prazos Críticos"
          value={urgentDeadlines.length}
          subtitle="Nos próximos 15 dias"
          icon={Clock}
          color="amber"
        />
        <KpiCard
          label="Taxa de Conversão"
          value={`${conversionRate}%`}
          subtitle={`${approvedCount} projeto${approvedCount !== 1 ? "s" : ""} aprovado${approvedCount !== 1 ? "s" : ""}`}
          icon={TrendingUp}
          color="emerald"
        />
      </div>

      {/* Middle section: Funnel + Recent Projects */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Funnel */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-indigo-600" />
            </div>
            <h2 className="font-semibold text-gray-900">Funil de Captação</h2>
          </div>
          <div className="space-y-3">
            {funnelStages.map((stage) => {
              const count = projectsByStage[stage] || 0
              const pct = (count / maxFunnelCount) * 100
              return (
                <div key={stage}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-600">
                      {stageLabels[stage]}
                    </span>
                    <span className="text-xs font-bold text-gray-800">{count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${stageColors[stage]}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Projects */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
                <Clock className="h-4 w-4 text-violet-600" />
              </div>
              <h2 className="font-semibold text-gray-900">Projetos Recentes</h2>
            </div>
            <Link
              href="/projects"
              className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              Ver todos
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-gray-400 mb-3">
                Nenhum projeto criado ainda.
              </p>
              <Link
                href="/radar"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
              >
                Explorar Oportunidades
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentProjects.map((project) => {
                const days = daysUntilDeadline(project.deadline)
                const isUrgent = days <= 10 && days >= 0
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="flex items-center gap-3 py-3 hover:bg-gray-50 -mx-5 px-5 transition-colors first:rounded-t-xl last:rounded-b-xl"
                  >
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${stageDots[project.stage] ?? "bg-gray-400"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {project.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        Prazo: {formatDate(project.deadline)}
                        {isUrgent && (
                          <span className="ml-1.5 text-red-600 font-semibold">
                            · {days} dias restantes
                          </span>
                        )}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold flex-shrink-0 ${
                        stageBadges[project.stage] ?? "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {stageLabels[project.stage]}
                    </span>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Readiness Panel */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                Prontidão Institucional
              </h2>
              <p className="text-xs text-gray-500">
                Habilitação para participar de editais
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">
              {readinessScore}%
            </div>
            <div className="text-xs text-gray-500">
              {okDocs.length}/{entityProfile.readinessDocuments.length} documentos OK
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-100 rounded-full mb-5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              readinessScore >= 80
                ? "bg-emerald-500"
                : readinessScore >= 60
                ? "bg-amber-400"
                : "bg-red-500"
            }`}
            style={{ width: `${readinessScore}%` }}
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {entityProfile.readinessDocuments.map((doc) => (
            <ReadinessBadge
              key={doc.id}
              status={doc.status}
              label={doc.name}
            />
          ))}
        </div>

        {(expiredDocs.length > 0 || pendingDocs.length > 0) && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
            <CheckCircle2 className="h-4 w-4 text-amber-600 flex-shrink-0" />
            <p className="text-xs text-amber-800">
              <span className="font-semibold">
                {expiredDocs.length + pendingDocs.length} documento(s)
              </span>{" "}
              precisam de regularização para desbloquear oportunidades — resolve na
              Secretaria competente.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
