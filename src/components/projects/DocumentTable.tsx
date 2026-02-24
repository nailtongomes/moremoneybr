import { Badge } from "@/src/components/ui/badge"
import { Button } from "@/src/components/ui/button"
import { formatRelativeTime } from "@/src/lib/utils"
import { FileText, Eye } from "lucide-react"
import type { DocumentItem, DocumentStatus } from "@/src/types"

interface DocumentTableProps {
  documents: DocumentItem[]
}

const statusLabels: Record<DocumentStatus, string> = {
  pendente: "Pendente",
  enviado: "Enviado",
  aprovado: "Aprovado",
  rejeitado: "Rejeitado",
}

const statusColors: Record<DocumentStatus, string> = {
  pendente: "bg-gray-100 text-gray-800",
  enviado: "bg-blue-100 text-blue-800",
  aprovado: "bg-green-100 text-green-800",
  rejeitado: "bg-red-100 text-red-800",
}

export function DocumentTable({ documents }: DocumentTableProps) {
  if (documents.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Nenhum documento adicionado. Na versão completa, documentos são
        importados automaticamente via integração.
      </div>
    )
  }

  const handleView = () => {
    alert(
      "Esta funcionalidade estará disponível na versão completa, com documentos integrados automaticamente via importação de sistemas públicos."
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-muted/50">
          <tr>
            <th className="text-left p-3 text-sm font-medium">Nome</th>
            <th className="text-left p-3 text-sm font-medium">Tipo</th>
            <th className="text-left p-3 text-sm font-medium">Categoria</th>
            <th className="text-left p-3 text-sm font-medium">Status</th>
            <th className="text-left p-3 text-sm font-medium">Data</th>
            <th className="text-left p-3 text-sm font-medium">Ações</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <tr key={doc.id} className="border-t hover:bg-muted/30">
              <td className="p-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{doc.name}</span>
                </div>
              </td>
              <td className="p-3 text-sm text-muted-foreground uppercase">
                {doc.type}
              </td>
              <td className="p-3 text-sm text-muted-foreground capitalize">
                {doc.category}
              </td>
              <td className="p-3">
                <Badge
                  variant="outline"
                  className={`text-xs ${statusColors[doc.status]}`}
                >
                  {statusLabels[doc.status]}
                </Badge>
              </td>
              <td className="p-3 text-sm text-muted-foreground">
                {formatRelativeTime(doc.uploadedAt)}
              </td>
              <td className="p-3">
                <Button variant="ghost" size="sm" onClick={handleView}>
                  <Eye className="h-4 w-4 mr-1" />
                  Ver
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
