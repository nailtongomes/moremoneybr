"use client"

import { use, useState } from "react"
import Link from "next/link"
import { useData } from "@/src/hooks/useData"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs"
import { ChecklistPanel } from "@/src/components/projects/ChecklistPanel"
import { DocumentTable } from "@/src/components/projects/DocumentTable"
import { LogTimeline } from "@/src/components/projects/LogTimeline"
import { StageAdvancer } from "@/src/components/projects/StageAdvancer"
import { formatCurrency, formatDate, daysUntilDeadline } from "@/src/lib/utils"
import {
  ArrowLeft,
  DollarSign,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Lock,
} from "lucide-react"
import type { ProjectStage, RiskLevel } from "@/src/types"

const stageLabels: Record<ProjectStage, string> = {
  identificada: "Identificada",
  qualificada: "Qualificada",
  em_elaboracao: "Em Elaboração",
  submetida: "Submetida",
  aprovada: "Aprovada",
  reprovada: "Reprovada",
}

const stageOrder: ProjectStage[] = [
  "identificada",
  "qualificada",
  "em_elaboracao",
  "submetida",
  "aprovada",
]

const riskConfig: Record<
  RiskLevel,
  { bg: string; text: string; icon: typeof AlertTriangle; label: string }
> = {
  alto: {
    bg: "bg-red-100 border-red-200",
    text: "text-red-700",
    icon: AlertTriangle,
    label: "Risco Alto",
  },
  medio: {
    bg: "bg-amber-100 border-amber-200",
    text: "text-amber-700",
    icon: Clock,
    label: "Risco Médio",
  },
  baixo: {
    bg: "bg-emerald-100 border-emerald-200",
    text: "text-emerald-700",
    icon: CheckCircle2,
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

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { projects, checklists, documents, logEvents, loading, refreshData } =
    useData()
  const [activeTab, setActiveTab] = useState("overview")

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-32 bg-gray-200 rounded" />
        <div className="h-10 w-96 bg-gray-200 rounded-xl" />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-gray-100 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          Projeto não encontrado
        </h2>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para Projetos
        </Link>
      </div>
    )
  }

  const projectChecklists = checklists.filter((c) => c.projectId === id)
  const projectDocuments = documents.filter((d) => d.projectId === id)
  const projectLogs = logEvents.filter((e) => e.projectId === id)
  const riskLevel = project.riskLevel || "baixo"
  const risk = riskConfig[riskLevel]
  const RiskIcon = risk.icon
  const days = daysUntilDeadline(project.deadline)

  const currentStageIndex = stageOrder.indexOf(project.stage as ProjectStage)
  const thematicPill = thematicPills[project.thematicArea] ?? "bg-slate-100 text-slate-700"

  const elaboracaoItems = projectChecklists.filter(
    (c) => c.category === "elaboracao"
  )
  const elaboracaoDone = elaboracaoItems.filter(
    (c) => c.status === "concluido"
  ).length
  const elaboracaoPct =
    elaboracaoItems.length > 0
      ? Math.round((elaboracaoDone / elaboracaoItems.length) * 100)
      : 0

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para Projetos
      </Link>

      {/* Page header */}
      <div>
        <div className="flex flex-wrap items-start gap-2 mb-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${thematicPill}`}
          >
            {project.thematicArea}
          </span>
          <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-gray-700">
            {stageLabels[project.stage]}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${risk.bg} ${risk.text}`}
          >
            <RiskIcon className="h-3 w-3" />
            {risk.label}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          {project.title}
        </h1>
        <p className="text-sm text-gray-500 mt-1 max-w-2xl">
          {project.description}
        </p>
      </div>

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
            <DollarSign className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Valor Estimado</p>
            <p className="font-bold text-gray-900">
              {formatCurrency(project.estimatedValue)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              days <= 10 && days >= 0
                ? "bg-red-50"
                : days <= 20 && days >= 0
                ? "bg-amber-50"
                : "bg-blue-50"
            }`}
          >
            <Calendar
              className={`h-5 w-5 ${
                days <= 10 && days >= 0
                  ? "text-red-600"
                  : days <= 20 && days >= 0
                  ? "text-amber-600"
                  : "text-blue-600"
              }`}
            />
          </div>
          <div>
            <p className="text-xs text-gray-500">Prazo de Submissão</p>
            <p
              className={`font-bold ${
                days <= 10 && days >= 0 ? "text-red-700" : "text-gray-900"
              }`}
            >
              {formatDate(project.deadline)}
            </p>
            {days >= 0 && (
              <p
                className={`text-xs ${
                  days <= 10 ? "text-red-500 font-semibold" : "text-gray-400"
                }`}
              >
                {days} dias restantes
              </p>
            )}
          </div>
        </div>

        {elaboracaoItems.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-500">Elaboração</p>
              <p className="text-xs font-bold text-gray-700">
                {elaboracaoDone}/{elaboracaoItems.length}
              </p>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  elaboracaoPct === 100
                    ? "bg-emerald-500"
                    : elaboracaoPct >= 50
                    ? "bg-indigo-500"
                    : "bg-amber-400"
                }`}
                style={{ width: `${elaboracaoPct}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {elaboracaoPct}% concluído
            </p>
          </div>
        )}
      </div>

      {/* Stage stepper */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-indigo-600" />
          </div>
          <h2 className="font-semibold text-gray-900">Avanço do Projeto</h2>
        </div>

        {/* Stepper */}
        <div className="flex items-center mb-5">
          {stageOrder.map((stage, idx) => {
            const isDone = idx < currentStageIndex
            const isCurrent = idx === currentStageIndex
            return (
              <div key={stage} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                      isDone
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : isCurrent
                        ? "bg-white border-indigo-600 text-indigo-600"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      idx + 1
                    )}
                  </div>
                  <p
                    className={`text-xs mt-1.5 text-center leading-tight max-w-16 ${
                      isDone || isCurrent
                        ? "text-gray-700 font-medium"
                        : "text-gray-400"
                    }`}
                  >
                    {stageLabels[stage]}
                  </p>
                </div>
                {idx < stageOrder.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-1 rounded ${
                      idx < currentStageIndex
                        ? "bg-indigo-600"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            )
          })}
        </div>

        <StageAdvancer project={project} onAdvance={refreshData} />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 rounded-xl bg-gray-100 p-1">
          <TabsTrigger value="checklist" className="rounded-lg text-xs">
            Checklist
          </TabsTrigger>
          <TabsTrigger value="documents" className="rounded-lg text-xs">
            Documentos
          </TabsTrigger>
          <TabsTrigger value="accountability" className="rounded-lg text-xs">
            Prestação
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-lg text-xs">
            Histórico
          </TabsTrigger>
        </TabsList>

        <TabsContent value="checklist">
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">
              Checklist de Elaboração
            </h3>
            <ChecklistPanel
              items={projectChecklists}
              category="elaboracao"
              onUpdate={refreshData}
            />
          </div>
        </TabsContent>

        <TabsContent value="documents">
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">
              Documentos do Projeto
            </h3>
            <DocumentTable documents={projectDocuments} />
          </div>
        </TabsContent>

        <TabsContent value="accountability">
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">
              Prestação de Contas
            </h3>
            {project.stage === "aprovada" ? (
              <ChecklistPanel
                items={projectChecklists}
                category="prestacao"
                onUpdate={refreshData}
              />
            ) : (
              <div className="flex flex-col items-center py-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-700 mb-1">
                  Seção bloqueada
                </p>
                <p className="text-xs text-gray-500 max-w-xs">
                  A prestação de contas fica disponível após a aprovação do projeto pela concedente.
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="history">
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">
              Histórico de Atividades
            </h3>
            <LogTimeline events={projectLogs} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
