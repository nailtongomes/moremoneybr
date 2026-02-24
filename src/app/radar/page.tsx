"use client"

import { useState } from "react"
import { useData } from "@/src/hooks/useData"
import { OpportunityCard } from "@/src/components/radar/OpportunityCard"
import { OpportunityFilters } from "@/src/components/radar/OpportunityFilters"
import { ReadinessBadge } from "@/src/components/shared/ReadinessBadge"
import { ScoreBadge } from "@/src/components/shared/ScoreBadge"
import { Button } from "@/src/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog"
import { formatCurrency, formatDate, daysUntilDeadline } from "@/src/lib/utils"
import type { Opportunity } from "@/src/types"
import { useRouter } from "next/navigation"
import {
  Calendar,
  DollarSign,
  Zap,
  ArrowRight,
  ListFilter,
  Rocket,
} from "lucide-react"

const effortLabels = { baixo: "Baixo", medio: "Médio", alto: "Alto" }
const effortColors = {
  baixo: "bg-emerald-100 text-emerald-700",
  medio: "bg-amber-100 text-amber-700",
  alto: "bg-red-100 text-red-700",
}

export default function RadarPage() {
  const { opportunities, entityProfile, loading } = useData()
  const router = useRouter()
  const [selectedOpportunity, setSelectedOpportunity] =
    useState<Opportunity | null>(null)
  const [thematicArea, setThematicArea] = useState("")
  const [effortLevel, setEffortLevel] = useState("")
  const [sortBy, setSortBy] = useState("score-desc")
  const [minValue, setMinValue] = useState("")

  if (loading || !entityProfile) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-72 bg-gray-200 rounded-xl" />
        <div className="h-24 bg-gray-100 rounded-2xl" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-52 bg-gray-100 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  let filtered = opportunities.filter((opp) => {
    if (opp.status !== "aberta") return false
    if (thematicArea && opp.thematicArea !== thematicArea) return false
    if (effortLevel && opp.effortLevel !== effortLevel) return false
    if (minValue && opp.estimatedValue < parseFloat(minValue)) return false
    return true
  })

  filtered = filtered.sort((a, b) => {
    switch (sortBy) {
      case "score-desc":
        return (b.matchScore || 0) - (a.matchScore || 0)
      case "score-asc":
        return (a.matchScore || 0) - (b.matchScore || 0)
      case "deadline-asc":
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      case "deadline-desc":
        return new Date(b.deadline).getTime() - new Date(a.deadline).getTime()
      case "value-desc":
        return b.estimatedValue - a.estimatedValue
      case "value-asc":
        return a.estimatedValue - b.estimatedValue
      default:
        return 0
    }
  })

  const avgScore =
    filtered.length > 0
      ? Math.round(
          filtered.reduce((sum, o) => sum + (o.matchScore || 0), 0) / filtered.length
        )
      : 0
  const urgentCount = filtered.filter(
    (o) => daysUntilDeadline(o.deadline) <= 15
  ).length

  const handleClearFilters = () => {
    setThematicArea("")
    setEffortLevel("")
    setMinValue("")
  }

  const handleInitiateProject = () => {
    if (!selectedOpportunity) return
    localStorage.setItem("mm_wizard_opportunity", selectedOpportunity.id)
    router.push("/projects?wizard=true")
  }

  const getReadinessForOpportunity = (opp: Opportunity) => {
    return opp.requiredDocuments.map((reqDoc) => {
      const normalizedReq = reqDoc.toLowerCase()
      const matchedDoc = entityProfile.readinessDocuments.find((doc) => {
        const normalizedDoc = doc.name.toLowerCase()
        return (
          normalizedDoc.includes(normalizedReq) ||
          normalizedReq.includes(normalizedDoc)
        )
      })
      return { name: reqDoc, status: matchedDoc?.status || "pendente" as const }
    })
  }

  const days = selectedOpportunity
    ? daysUntilDeadline(selectedOpportunity.deadline)
    : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Radar de Oportunidades
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Oportunidades rankeadas por aderência ao perfil da entidade
        </p>
      </div>

      {/* Stats bar */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="bg-white rounded-2xl border border-gray-200 px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
            <ListFilter className="h-4 w-4 text-blue-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{filtered.length}</p>
            <p className="text-xs text-gray-500">oportunidade{filtered.length !== 1 ? "s" : ""} encontrada{filtered.length !== 1 ? "s" : ""}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
            <Zap className="h-4 w-4 text-indigo-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{avgScore}%</p>
            <p className="text-xs text-gray-500">aderência média ao perfil</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
            <Calendar className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{urgentCount}</p>
            <p className="text-xs text-gray-500">prazo em 15 dias</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <OpportunityFilters
        thematicArea={thematicArea}
        effortLevel={effortLevel}
        sortBy={sortBy}
        minValue={minValue}
        onThematicAreaChange={setThematicArea}
        onEffortLevelChange={setEffortLevel}
        onSortByChange={setSortBy}
        onMinValueChange={setMinValue}
        onClearFilters={handleClearFilters}
      />

      {/* Card grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
          <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
            <ListFilter className="h-6 w-6 text-gray-400" />
          </div>
          <p className="text-gray-500 mb-4 text-sm">
            Nenhuma oportunidade encontrada para os filtros selecionados.
          </p>
          <Button variant="outline" onClick={handleClearFilters}>
            Limpar filtros
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              onClick={() => setSelectedOpportunity(opportunity)}
            />
          ))}
        </div>
      )}

      {/* Detail Dialog */}
      <Dialog
        open={!!selectedOpportunity}
        onOpenChange={(open) => !open && setSelectedOpportunity(null)}
      >
        {selectedOpportunity && (
          <DialogContent
            className="max-w-2xl"
            onClose={() => setSelectedOpportunity(null)}
          >
            <DialogHeader>
              <div className="flex items-start gap-3 pr-8">
                <div className="flex-1 min-w-0">
                  <DialogTitle className="text-base leading-snug">
                    {selectedOpportunity.title}
                  </DialogTitle>
                  <DialogDescription className="mt-1">
                    {selectedOpportunity.source}
                  </DialogDescription>
                </div>
                {selectedOpportunity.matchScore !== undefined && (
                  <ScoreBadge score={selectedOpportunity.matchScore} size="lg" />
                )}
              </div>
            </DialogHeader>

            <div className="px-6 pb-6 space-y-5">
              <p className="text-sm text-gray-600 leading-relaxed">
                {selectedOpportunity.description}
              </p>

              {/* Key info */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <DollarSign className="h-3.5 w-3.5 text-gray-400" />
                    <p className="text-xs text-gray-500">Valor máx.</p>
                  </div>
                  <p className="font-bold text-gray-900 text-sm">
                    {formatCurrency(selectedOpportunity.estimatedValue)}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Calendar className="h-3.5 w-3.5 text-gray-400" />
                    <p className="text-xs text-gray-500">Prazo</p>
                  </div>
                  <p className={`font-bold text-sm ${days <= 15 ? "text-red-600" : "text-gray-900"}`}>
                    {formatDate(selectedOpportunity.deadline)}
                    {days >= 0 && (
                      <span className="block text-xs font-normal mt-0.5">
                        {days} dias
                      </span>
                    )}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Zap className="h-3.5 w-3.5 text-gray-400" />
                    <p className="text-xs text-gray-500">Esforço</p>
                  </div>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${effortColors[selectedOpportunity.effortLevel]}`}>
                    {effortLabels[selectedOpportunity.effortLevel]}
                  </span>
                </div>
              </div>

              {/* Eligibility */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">
                  Critérios de Elegibilidade
                </h4>
                <ul className="space-y-1.5">
                  {selectedOpportunity.eligibilityCriteria.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <ArrowRight className="h-3.5 w-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Readiness */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">
                  Diagnóstico de Prontidão
                </h4>
                <div className="space-y-1.5">
                  {getReadinessForOpportunity(selectedOpportunity).map((doc, i) => (
                    <ReadinessBadge key={i} status={doc.status} label={doc.name} />
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                <Button
                  variant="outline"
                  onClick={() => setSelectedOpportunity(null)}
                >
                  Fechar
                </Button>
                <Button
                  onClick={handleInitiateProject}
                  className="flex items-center gap-2"
                >
                  <Rocket className="h-4 w-4" />
                  Iniciar Projeto
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
