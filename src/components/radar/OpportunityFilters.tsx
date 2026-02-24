"use client"

import { Select } from "@/src/components/ui/select"
import { Label } from "@/src/components/ui/label"
import { Input } from "@/src/components/ui/input"
import { Filter, X } from "lucide-react"

interface OpportunityFiltersProps {
  thematicArea: string
  effortLevel: string
  sortBy: string
  minValue: string
  onThematicAreaChange: (value: string) => void
  onEffortLevelChange: (value: string) => void
  onSortByChange: (value: string) => void
  onMinValueChange: (value: string) => void
  onClearFilters: () => void
}

export function OpportunityFilters({
  thematicArea,
  effortLevel,
  sortBy,
  minValue,
  onThematicAreaChange,
  onEffortLevelChange,
  onSortByChange,
  onMinValueChange,
  onClearFilters,
}: OpportunityFiltersProps) {
  const hasActiveFilters = thematicArea || effortLevel || minValue

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center">
            <Filter className="h-3.5 w-3.5 text-indigo-600" />
          </div>
          <h3 className="font-semibold text-sm text-gray-900">Filtros e Ordenação</h3>
          {hasActiveFilters && (
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
              Ativo
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-900 transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            Limpar filtros
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1.5">
          <Label htmlFor="area" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            Área Temática
          </Label>
          <Select
            id="area"
            value={thematicArea}
            onChange={(e) => onThematicAreaChange(e.target.value)}
            className="rounded-xl text-sm"
          >
            <option value="">Todas as áreas</option>
            <option value="infraestrutura">Infraestrutura</option>
            <option value="educação">Educação</option>
            <option value="saúde">Saúde</option>
            <option value="meio ambiente">Meio Ambiente</option>
            <option value="esporte">Esporte</option>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="effort" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            Nível de Esforço
          </Label>
          <Select
            id="effort"
            value={effortLevel}
            onChange={(e) => onEffortLevelChange(e.target.value)}
            className="rounded-xl text-sm"
          >
            <option value="">Qualquer esforço</option>
            <option value="baixo">Baixo</option>
            <option value="medio">Médio</option>
            <option value="alto">Alto</option>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="sort" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            Ordenar Por
          </Label>
          <Select
            id="sort"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            className="rounded-xl text-sm"
          >
            <option value="score-desc">Score ↓ (maior)</option>
            <option value="score-asc">Score ↑ (menor)</option>
            <option value="deadline-asc">Prazo (urgente)</option>
            <option value="deadline-desc">Prazo (distante)</option>
            <option value="value-desc">Valor ↓ (maior)</option>
            <option value="value-asc">Valor ↑ (menor)</option>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="minValue" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            Valor Mínimo (R$)
          </Label>
          <Input
            id="minValue"
            type="number"
            placeholder="Sem mínimo"
            value={minValue}
            onChange={(e) => onMinValueChange(e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>
      </div>
    </div>
  )
}
