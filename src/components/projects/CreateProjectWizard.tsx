"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/src/components/ui/dialog"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { Badge } from "@/src/components/ui/badge"
import { formatCurrency } from "@/src/lib/utils"
import { createProjectFromOpportunity } from "@/src/lib/logic"
import type { Opportunity, EntityProfile } from "@/src/types"

interface CreateProjectWizardProps {
  opportunity: Opportunity
  entityProfile: EntityProfile
  onClose: () => void
  onSuccess: () => void
}

export function CreateProjectWizard({
  opportunity,
  entityProfile,
  onClose,
  onSuccess,
}: CreateProjectWizardProps) {
  const [step, setStep] = useState(1)
  const [title, setTitle] = useState(opportunity.title)
  const [description, setDescription] = useState(opportunity.description)
  const [estimatedValue, setEstimatedValue] = useState(
    opportunity.estimatedValue.toString()
  )

  const handleCreate = () => {
    if (!title.trim()) {
      alert("O título do projeto é obrigatório.")
      return
    }

    createProjectFromOpportunity(opportunity, entityProfile, {
      title,
      description,
      estimatedValue: parseFloat(estimatedValue) || opportunity.estimatedValue,
    })

    onSuccess()
    onClose()
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" onClose={onClose}>
        <DialogHeader>
          <DialogTitle>Criar Projeto - Passo {step} de 3</DialogTitle>
        </DialogHeader>

        <div className="p-6">
          <div className="flex gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded ${
                  s <= step ? "bg-primary" : "bg-gray-200"
                }`}
              />
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Confirmar Dados da Oportunidade</h3>
              <div className="space-y-3 bg-muted/30 p-4 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Título</p>
                  <p className="text-sm text-muted-foreground">
                    {opportunity.title}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">Fonte</p>
                  <p className="text-sm text-muted-foreground">
                    {opportunity.source}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">Área Temática</p>
                  <Badge variant="secondary">{opportunity.thematicArea}</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium">Valor Estimado</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(opportunity.estimatedValue)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Editar Informações do Projeto</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">
                    Título do Projeto <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Digite o título do projeto"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <textarea
                    id="description"
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Descreva o projeto"
                  />
                </div>
                <div>
                  <Label htmlFor="value">Valor Estimado (R$)</Label>
                  <Input
                    id="value"
                    type="number"
                    value={estimatedValue}
                    onChange={(e) => setEstimatedValue(e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Revisar e Confirmar</h3>
              <div className="space-y-3 bg-muted/30 p-4 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Título</p>
                  <p className="text-sm text-muted-foreground">{title}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Descrição</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Valor</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(parseFloat(estimatedValue))}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">Área</p>
                  <Badge variant="secondary">{opportunity.thematicArea}</Badge>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {step > 1 && (
            <Button variant="outline" onClick={() => setStep(step - 1)}>
              Voltar
            </Button>
          )}
          {step < 3 ? (
            <Button onClick={() => setStep(step + 1)}>Próximo</Button>
          ) : (
            <Button onClick={handleCreate}>Criar Projeto</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
