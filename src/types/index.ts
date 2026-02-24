// ─────────────────────────────────────────────
// Perfil da Entidade
// ─────────────────────────────────────────────

export type EntityType = "prefeitura" | "consorcio" | "ong" | "autarquia";

export type ReadinessStatus = "ok" | "vencido" | "pendente" | "nao_se_aplica";

export type ReadinessDocument = {
  id: string;
  name: string;
  status: ReadinessStatus;
  expiresAt?: string;        // ISO date string (YYYY-MM-DD)
  notes?: string;
};

export type EntityProfile = {
  id: string;
  name: string;
  type: EntityType;
  state: string;             // UF, ex: "SP"
  city: string;
  population?: number;       // habitantes
  thematicAreas: string[];   // ex: ["infraestrutura", "educação", "saúde"]
  annualBudget?: number;     // em reais
  readinessDocuments: ReadinessDocument[];
};

// ─────────────────────────────────────────────
// Oportunidade de Captação
// ─────────────────────────────────────────────

export type EffortLevel = "baixo" | "medio" | "alto";
export type OpportunityStatus = "aberta" | "encerrada" | "suspensa";

export type Opportunity = {
  id: string;
  title: string;
  source: string;                  // ex: "Portal Federal de Transferências"
  thematicArea: string;            // ex: "infraestrutura"
  description: string;
  estimatedValue: number;          // valor máximo em reais
  minValue?: number;               // contrapartida mínima ou valor mínimo de projeto
  deadline: string;                // ISO date string (YYYY-MM-DD)
  effortLevel: EffortLevel;
  requiredDocuments: string[];     // nomes genéricos dos documentos exigidos
  eligibilityCriteria: string[];   // critérios textuais genéricos
  matchScore?: number;             // 0–100, computado em runtime (não armazenado no JSON)
  status: OpportunityStatus;
  tags: string[];
};

// ─────────────────────────────────────────────
// Projeto de Captação
// ─────────────────────────────────────────────

export type ProjectStage =
  | "identificada"
  | "qualificada"
  | "em_elaboracao"
  | "submetida"
  | "aprovada"
  | "reprovada";

export type RiskLevel = "baixo" | "medio" | "alto";

export type Project = {
  id: string;
  opportunityId: string;
  title: string;
  description: string;
  estimatedValue: number;          // em reais
  stage: ProjectStage;
  thematicArea: string;
  deadline: string;                // ISO date string — prazo de submissão
  createdAt: string;               // ISO datetime string
  updatedAt: string;               // ISO datetime string
  riskLevel?: RiskLevel;           // computado em runtime via computeProjectRisk()
  tags: string[];
};

// ─────────────────────────────────────────────
// Checklist
// ─────────────────────────────────────────────

export type ChecklistCategory = "elaboracao" | "prestacao";
export type ChecklistStatus = "pendente" | "em_andamento" | "concluido" | "bloqueado";

export type ChecklistItem = {
  id: string;
  projectId: string;
  category: ChecklistCategory;
  label: string;
  description?: string;
  status: ChecklistStatus;
  required: boolean;               // se true, impede avanço de estágio se não concluído
  completedAt?: string;            // ISO datetime — preenchido ao marcar como "concluido"
};

// ─────────────────────────────────────────────
// Documento (simulado)
// ─────────────────────────────────────────────

export type DocumentType = "pdf" | "docx" | "xlsx" | "imagem" | "outro";
export type DocumentCategory = "elaboracao" | "prestacao" | "habilitacao";
export type DocumentStatus = "pendente" | "enviado" | "aprovado" | "rejeitado";

export type DocumentItem = {
  id: string;
  projectId: string;
  name: string;
  type: DocumentType;
  category: DocumentCategory;
  uploadedAt: string;              // ISO datetime simulado
  status: DocumentStatus;
  sizeKb?: number;
};

// ─────────────────────────────────────────────
// Log de Eventos
// ─────────────────────────────────────────────

export type LogCategory =
  | "stage_change"
  | "checklist"
  | "document"
  | "comment"
  | "alert";

export type LogEvent = {
  id: string;
  projectId: string;
  timestamp: string;               // ISO datetime string
  actor: string;                   // ex: "Ana Lúcia", "Sistema"
  action: string;                  // descrição curta da ação
  details?: string;                // detalhe adicional opcional
  category: LogCategory;
};
