"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useData } from "@/src/hooks/useData"
import { ProjectCard } from "@/src/components/projects/ProjectCard"
import { CreateProjectWizard } from "@/src/components/projects/CreateProjectWizard"
import { formatCurrency } from "@/src/lib/utils"
import { Radar, FolderKanban } from "lucide-react"
import type { ProjectStage } from "@/src/types"

const stageConfig: Record<
  ProjectStage,
  { label: string; color: string; dot: string; headerBg: string }
> = {
  identificada: {
    label: "Identificada",
    color: "border-t-gray-400",
    dot: "bg-gray-400",
    headerBg: "bg-gray-50",
  },
  qualificada: {
    label: "Qualificada",
    color: "border-t-blue-400",
    dot: "bg-blue-400",
    headerBg: "bg-blue-50",
  },
  em_elaboracao: {
    label: "Em Elaboração",
    color: "border-t-indigo-500",
    dot: "bg-indigo-500",
    headerBg: "bg-indigo-50",
  },
  submetida: {
    label: "Submetida",
    color: "border-t-violet-500",
    dot: "bg-violet-500",
    headerBg: "bg-violet-50",
  },
  aprovada: {
    label: "Aprovada",
    color: "border-t-emerald-500",
    dot: "bg-emerald-500",
    headerBg: "bg-emerald-50",
  },
  reprovada: {
    label: "Reprovada",
    color: "border-t-red-500",
    dot: "bg-red-500",
    headerBg: "bg-red-50",
  },
}

const stageOrder: ProjectStage[] = [
  "identificada",
  "qualificada",
  "em_elaboracao",
  "submetida",
  "aprovada",
]

function ProjectsContent() {
  const { projects, opportunities, entityProfile, loading, refreshData } =
    useData()
  const searchParams = useSearchParams()
  const [showWizard, setShowWizard] = useState(false)
  const [selectedOpportunity, setSelectedOpportunity] = useState<string | null>(
    null
  )

  useEffect(() => {
    if (searchParams.get("wizard") === "true") {
      const oppId = localStorage.getItem("mm_wizard_opportunity")
      if (oppId) {
        setSelectedOpportunity(oppId)
        setShowWizard(true)
        localStorage.removeItem("mm_wizard_opportunity")
      }
    }
  }, [searchParams])

  if (loading || !entityProfile) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-56 bg-gray-200 rounded-xl" />
        <div className="flex gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-72 flex-shrink-0 h-96 bg-gray-100 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  const projectsByStage = projects.reduce((acc, project) => {
    if (!acc[project.stage]) acc[project.stage] = []
    acc[project.stage].push(project)
    return acc
  }, {} as Record<ProjectStage, typeof projects>)

  const totalPipelineValue = projects
    .filter((p) => p.stage !== "reprovada")
    .reduce((sum, p) => sum + p.estimatedValue, 0)

  const opportunity = opportunities.find((o) => o.id === selectedOpportunity)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meus Projetos</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Pipeline CRM de captação de recursos
          </p>
        </div>
        {projects.length > 0 && (
          <div className="text-right">
            <p className="text-xs text-gray-500">Valor total no funil</p>
            <p className="text-lg font-bold text-indigo-700">
              {formatCurrency(totalPipelineValue)}
            </p>
          </div>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
            <FolderKanban className="h-7 w-7 text-indigo-400" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">
            Nenhum projeto no funil
          </h3>
          <p className="text-sm text-gray-500 mb-5 max-w-xs mx-auto">
            Explore o Radar e inicie seu primeiro projeto a partir de uma
            oportunidade identificada.
          </p>
          <Link
            href="/radar"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
          >
            <Radar className="h-4 w-4" />
            Ir para o Radar
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto pb-4 -mx-6 px-6">
          <div className="flex gap-4" style={{ minWidth: "max-content" }}>
            {stageOrder.map((stage) => {
              const stageProjects = projectsByStage[stage] || []
              const stageTotal = stageProjects.reduce(
                (sum, p) => sum + p.estimatedValue,
                0
              )
              const cfg = stageConfig[stage]

              return (
                <div
                  key={stage}
                  className={`w-72 flex-shrink-0 rounded-2xl border border-t-4 border-gray-200 ${cfg.color} bg-white shadow-sm`}
                >
                  {/* Column header */}
                  <div className={`px-4 py-3 rounded-t-xl ${cfg.headerBg}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                        <h3 className="font-semibold text-sm text-gray-900">
                          {cfg.label}
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-gray-500 bg-white rounded-full w-6 h-6 flex items-center justify-center">
                        {stageProjects.length}
                      </span>
                    </div>
                    {stageTotal > 0 && (
                      <p className="text-xs text-gray-500 mt-1 ml-4">
                        {formatCurrency(stageTotal)}
                      </p>
                    )}
                  </div>

                  {/* Cards */}
                  <div className="p-3 space-y-3 min-h-24">
                    {stageProjects.length === 0 ? (
                      <div className="text-center py-8 text-xs text-gray-400">
                        Nenhum projeto
                      </div>
                    ) : (
                      stageProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {showWizard && opportunity && (
        <CreateProjectWizard
          opportunity={opportunity}
          entityProfile={entityProfile}
          onClose={() => {
            setShowWizard(false)
            setSelectedOpportunity(null)
          }}
          onSuccess={() => {
            refreshData()
          }}
        />
      )}
    </div>
  )
}

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-56 bg-gray-200 rounded-xl" />
          <div className="flex gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-72 h-96 bg-gray-100 rounded-2xl" />
            ))}
          </div>
        </div>
      }
    >
      <ProjectsContent />
    </Suspense>
  )
}
