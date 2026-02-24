"use client"

import { useState } from "react"
import { Button } from "@/src/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/src/components/ui/dialog"
import { advanceProjectStage } from "@/src/lib/logic"
import type { Project, ProjectStage } from "@/src/types"
import { ChevronRight, CheckCircle2 } from "lucide-react"

interface StageAdvancerProps {
  project: Project
  onAdvance: () => void
}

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

export function StageAdvancer({ project, onAdvance }: StageAdvancerProps) {
  const [showConfirm, setShowConfirm] = useState(false)

  const currentIndex = stageOrder.indexOf(project.stage as ProjectStage)
  const nextStage = stageOrder[currentIndex + 1]

  if (
    !nextStage ||
    project.stage === "aprovada" ||
    project.stage === "reprovada"
  ) {
    if (project.stage === "aprovada") {
      return (
        <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 rounded-xl px-4 py-3 border border-emerald-200">
          <CheckCircle2 className="h-5 w-5" />
          <span className="text-sm font-semibold">
            Projeto aprovado — em fase de execução
          </span>
        </div>
      )
    }
    return null
  }

  const handleAdvance = () => {
    const result = advanceProjectStage(project.id, nextStage)
    if (result.success) {
      setShowConfirm(false)
      onAdvance()
    } else {
      alert(result.error)
    }
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">Próxima etapa</p>
          <p className="font-semibold text-gray-900">
            {stageLabels[nextStage]}
          </p>
        </div>
        <Button
          onClick={() => setShowConfirm(true)}
          className="flex items-center gap-2"
        >
          Avançar para {stageLabels[nextStage]}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent onClose={() => setShowConfirm(false)}>
          <DialogHeader>
            <DialogTitle>Confirmar Avanço de Estágio</DialogTitle>
            <DialogDescription>
              Avançar o projeto de{" "}
              <strong>{stageLabels[project.stage as ProjectStage]}</strong> para{" "}
              <strong>{stageLabels[nextStage]}</strong>? Esta ação será
              registrada no histórico.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirm(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleAdvance}>Confirmar Avanço</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
