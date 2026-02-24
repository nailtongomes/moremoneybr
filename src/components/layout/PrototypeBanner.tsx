import { Info } from "lucide-react"

export function PrototypeBanner() {
  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2">
      <div className="container mx-auto flex items-center justify-center gap-2 text-xs text-amber-900">
        <Info className="h-3.5 w-3.5 flex-shrink-0" />
        <p className="text-center">
          <span className="font-semibold">Dados demonstrativos</span> ·
          Protótipo para validação de conceito ·
          As integrações com sistemas públicos serão realizadas via RPA e scraping automatizado na versão completa do produto.
        </p>
      </div>
    </div>
  )
}
