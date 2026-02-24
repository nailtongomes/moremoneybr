# SPEC — MoreMoney: Especificação Técnica do Protótipo
> Versão 0.1 — Protótipo frontend com dados simulados

---

## 1. Stack e Restrições Técnicas

| Item | Decisão |
|---|---|
| Framework | Next.js 14+ com **App Router** |
| Linguagem | TypeScript — `strict: true` no `tsconfig.json` |
| Estilização | Tailwind CSS + shadcn/ui (componentes base: Button, Card, Badge, Tabs, Dialog, Select, Checkbox, Progress) |
| Ícones | Lucide React |
| Gráficos | Recharts (KPIs e funil no Dashboard) |
| Dados | Exclusivamente arquivos JSON estáticos em `/src/mock/*.json` — zero chamadas a APIs externas |
| Backend | Nenhum. Sem servidor, sem banco de dados, sem variáveis de ambiente sensíveis |
| Autenticação | Nenhuma. A aplicação abre diretamente no Dashboard sem login |
| Node version | ≥ 18 |
| Package manager | npm ou pnpm (documentar no README qual foi usado) |

### Persistência via LocalStorage (opcional, recomendada para demo)

Se implementada, seguir este contrato:

| Chave | Tipo | Propósito |
|---|---|---|
| `mm_projects` | `Project[]` (serializado) | Projetos criados ou editados durante a sessão |
| `mm_checklist_[projectId]` | `ChecklistItem[]` | Status atualizado dos itens de checklist por projeto |
| `mm_log_[projectId]` | `LogEvent[]` | Eventos gerados durante a sessão por projeto |
| `mm_demo_reset` | `boolean` | Flag para indicar que o estado foi resetado |

**Reset de demo:** Botão "Resetar Demo" disponível no footer ou menu de configurações. Ao clicar, limpa todas as chaves `mm_*` do LocalStorage e recarrega os dados dos JSONs base. Deve exibir um toast de confirmação: "Demo resetada para o estado inicial."

---

## 2. Rotas Obrigatórias

| Rota | Objetivo |
|---|---|
| `/` | Dashboard com KPIs do funil, alertas de prontidão institucional e resumo de projetos recentes |
| `/radar` | Lista rankeada de oportunidades com filtros, scores e painel de detalhe/diagnóstico |
| `/projects` | Pipeline CRM — visão Kanban por estágio com valores acumulados |
| `/projects/[id]` | Workspace do projeto com sistema de tabs |

**Decisão de arquitetura — Prestação de Contas:**
A prestação de contas é implementada como **aba (tab) dentro de `/projects/[id]`**, não como rota separada `/reporting/[id]`. Isso mantém o contexto do projeto visível durante toda a navegação e simplifica o fluxo da demo.

### Tabs do Workspace (`/projects/[id]`)

| Tab | Conteúdo |
|---|---|
| Visão Geral | Resumo do projeto: valor, prazo, estágio atual, risco, score de origem, botão para avançar estágio |
| Checklist de Elaboração | Lista de itens de elaboração com toggle de status e barra de progresso |
| Documentos | Tabela de documentos simulados com nome, tipo, status e data |
| Prestação de Contas | Checklist de execução com progresso + log de comprovantes simulados |
| Histórico | Timeline de LogEvents com timestamps e responsáveis |

### Navegação Global (Sidebar)

- Dashboard (`/`)
- Radar de Oportunidades (`/radar`)
- Meus Projetos (`/projects`)
- Perfil da Entidade (modal ou drawer — leitura apenas no protótipo)
- Link de "Resetar Demo" (footer da sidebar)

---

## 3. Modelo de Dados (TypeScript Types)

Localização: `/src/types/index.ts`

```typescript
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
```

---

## 4. Contratos dos Arquivos JSON

### `/src/mock/opportunities.json`

- **Tipo:** `Opportunity[]`
- **Quantidade mínima:** 12 itens
- **Variação obrigatória:**
  - Ao menos 4 áreas temáticas distintas (ex: infraestrutura, educação, saúde, meio ambiente)
  - Prazos distribuídos entre 7 e 120 dias a partir de 2025-03-01
  - Valores entre R$ 150.000 e R$ 5.000.000
  - Ao menos 3 oportunidades com `effortLevel: "baixo"`, 4 com `"medio"`, 3 com `"alto"`
  - Ao menos 2 com `status: "encerrada"` ou `"suspensa"` (para demonstrar filtros)
- **Campos obrigatórios:** `id`, `title`, `source`, `thematicArea`, `description`, `estimatedValue`, `deadline`, `effortLevel`, `requiredDocuments`, `eligibilityCriteria`, `status`, `tags`
- **Nota:** o campo `matchScore` **não deve estar no JSON** — é computado em runtime

**Exemplo (1 item):**
```json
[
  {
    "id": "opp-001",
    "title": "Programa de Pavimentação de Vias Urbanas",
    "source": "Portal Federal de Transferências",
    "thematicArea": "infraestrutura",
    "description": "Recursos destinados à pavimentação e recapeamento de vias em municípios de pequeno e médio porte, com foco em vias de alto fluxo em áreas urbanas consolidadas.",
    "estimatedValue": 1500000,
    "minValue": 300000,
    "deadline": "2025-04-15",
    "effortLevel": "medio",
    "requiredDocuments": [
      "Certidão de Regularidade Fiscal",
      "Plano de Trabalho",
      "Projeto Técnico de Engenharia"
    ],
    "eligibilityCriteria": [
      "Município com até 100 mil habitantes",
      "Contrapartida mínima de 10% do valor total",
      "Ausência de restrições em sistemas de controle federal"
    ],
    "status": "aberta",
    "tags": ["pavimentação", "infraestrutura urbana", "mobilidade"]
  }
]
```

---

### `/src/mock/projects.json`

- **Tipo:** `Project[]`
- **Quantidade mínima:** 6 itens
- **Variação obrigatória:**
  - Ao menos 1 projeto em cada estágio: `identificada`, `qualificada`, `em_elaboracao`, `submetida`, `aprovada`
  - Ao menos 1 projeto com prazo em menos de 10 dias (para demonstrar risco alto)
  - `opportunityId` deve referenciar IDs existentes em `opportunities.json`
- **Campos obrigatórios:** `id`, `opportunityId`, `title`, `description`, `estimatedValue`, `stage`, `thematicArea`, `deadline`, `createdAt`, `updatedAt`, `tags`
- **Nota:** `riskLevel` **não deve estar no JSON** — é computado em runtime

**Exemplo (1 item):**
```json
[
  {
    "id": "proj-001",
    "opportunityId": "opp-001",
    "title": "Pavimentação do Bairro Industrial — Fase 1",
    "description": "Recapeamento de 4,2 km de vias no distrito industrial sul, beneficiando transporte de carga e mobilidade de trabalhadores.",
    "estimatedValue": 980000,
    "stage": "em_elaboracao",
    "thematicArea": "infraestrutura",
    "deadline": "2025-04-10",
    "createdAt": "2025-03-01T09:00:00Z",
    "updatedAt": "2025-03-05T14:22:00Z",
    "tags": ["pavimentação", "infraestrutura", "distrito industrial"]
  }
]
```

---

### `/src/mock/entity-profile.json`

- **Tipo:** `EntityProfile` (objeto único, não array)
- **Campos obrigatórios:** `id`, `name`, `type`, `state`, `city`, `thematicAreas`, `readinessDocuments`
- **`readinessDocuments`:** Mínimo 8 itens, com ao menos 2 com `status: "vencido"` ou `"pendente"` (para demonstrar o alerta de prontidão)

**Exemplo:**
```json
{
  "id": "entity-001",
  "name": "Prefeitura Municipal de Exemplo",
  "type": "prefeitura",
  "state": "SP",
  "city": "Exemplo",
  "population": 58000,
  "thematicAreas": ["infraestrutura", "educação", "saúde", "meio ambiente"],
  "annualBudget": 85000000,
  "readinessDocuments": [
    {
      "id": "doc-r-001",
      "name": "Certidão de Regularidade Fiscal Federal",
      "status": "ok",
      "expiresAt": "2025-12-31"
    },
    {
      "id": "doc-r-002",
      "name": "Certidão de Regularidade Previdenciária",
      "status": "vencido",
      "expiresAt": "2025-01-15",
      "notes": "Processo de renovação em andamento junto ao órgão competente"
    }
  ]
}
```

---

### `/src/mock/checklists.json`

- **Tipo:** `ChecklistItem[]`
- **Quantidade mínima:** 5 itens de `elaboracao` + 5 itens de `prestacao` para cada projeto com `stage >= "em_elaboracao"` (mínimo 3 projetos cobertos)
- **Campos obrigatórios:** `id`, `projectId`, `category`, `label`, `status`, `required`

**Exemplo (1 item):**
```json
[
  {
    "id": "chk-001",
    "projectId": "proj-001",
    "category": "elaboracao",
    "label": "Elaborar Plano de Trabalho",
    "description": "Documento descrevendo metas, cronograma físico-financeiro, metodologia de execução e indicadores de resultado.",
    "status": "em_andamento",
    "required": true
  }
]
```

---

### `/src/mock/documents.json`

- **Tipo:** `DocumentItem[]`
- **Quantidade mínima:** 3 documentos por projeto com `stage >= "em_elaboracao"`
- **Campos obrigatórios:** `id`, `projectId`, `name`, `type`, `category`, `uploadedAt`, `status`

**Exemplo (1 item):**
```json
[
  {
    "id": "docitem-001",
    "projectId": "proj-001",
    "name": "Plano_de_Trabalho_v2.docx",
    "type": "docx",
    "category": "elaboracao",
    "uploadedAt": "2025-03-03T11:00:00Z",
    "status": "enviado",
    "sizeKb": 245
  }
]
```

---

### `/src/mock/log-events.json`

- **Tipo:** `LogEvent[]`
- **Quantidade mínima:** 5 eventos por projeto com `stage >= "em_elaboracao"`
- **Variação obrigatória:** ao menos 1 evento de cada categoria: `stage_change`, `checklist`, `document`
- **Campos obrigatórios:** `id`, `projectId`, `timestamp`, `actor`, `action`, `category`

**Exemplo (1 item):**
```json
[
  {
    "id": "log-001",
    "projectId": "proj-001",
    "timestamp": "2025-03-01T09:00:00Z",
    "actor": "Ana Lúcia",
    "action": "Projeto criado a partir da oportunidade 'Pavimentação de Vias Urbanas'",
    "category": "stage_change"
  }
]
```

---

## 5. Funções de Lógica

Localização: `/src/lib/logic.ts`

---

### `computeMatchScore`

```typescript
function computeMatchScore(
  opportunity: Opportunity,
  profile: EntityProfile
): number
```

**Retorno:** inteiro entre 0 e 100.

**Regra de negócio (soma de pontos, máximo 100):**

| Critério | Pontos |
|---|---|
| `opportunity.thematicArea` está em `profile.thematicAreas` | +40 |
| Proporção de `opportunity.requiredDocuments` cobertos por `profile.readinessDocuments` com `status === "ok"` × 30 | 0–30 |
| `deadline` > 30 dias a partir de hoje | +15 |
| `deadline` entre 15 e 30 dias | +8 |
| `deadline` < 15 dias | +0 |
| `effortLevel === "baixo"` | +15 |
| `effortLevel === "medio"` | +8 |
| `effortLevel === "alto"` | +0 |

**Implementação:** `return Math.min(100, Math.round(soma))`

**Correspondência de documentos:** Verificar se o nome (normalizado: lowercase, sem acentos) do documento em `requiredDocuments` está contido no nome de algum `ReadinessDocument` com `status === "ok"` no perfil. Correspondência por substring é aceitável no protótipo.

---

### `computeProjectRisk`

```typescript
function computeProjectRisk(
  project: Project,
  checklist: ChecklistItem[]
): RiskLevel
```

**Retorno:** `"baixo" | "medio" | "alto"`

**Regra de negócio:**

1. Calcular `daysUntilDeadline` = diferença em dias entre `project.deadline` e hoje (pode ser negativo se vencido).
2. Calcular `pendingRequired` = quantidade de itens onde `projectId === project.id`, `category === "elaboracao"`, `required === true` e `status !== "concluido"`.
3. **Alto:** `daysUntilDeadline < 10` **E** `pendingRequired > 3`, **OU** `daysUntilDeadline < 0`.
4. **Médio:** `daysUntilDeadline < 20` **OU** `pendingRequired > 2`.
5. **Baixo:** todos os outros casos.

---

### `createProjectFromOpportunity`

```typescript
function createProjectFromOpportunity(
  opportunity: Opportunity,
  profile: EntityProfile,
  overrides?: Partial<Pick<Project, "title" | "description" | "estimatedValue">>
): Project
```

**Retorno:** objeto `Project` criado.

**Regra de negócio:**

1. Gerar `id` com formato `"proj-" + Date.now()`.
2. `title` = `overrides?.title ?? opportunity.title`.
3. `description` = `overrides?.description ?? opportunity.description`.
4. `estimatedValue` = `overrides?.estimatedValue ?? opportunity.estimatedValue`.
5. `stage` = `"identificada"`.
6. `deadline` = `opportunity.deadline`.
7. `thematicArea` = `opportunity.thematicArea`.
8. `opportunityId` = `opportunity.id`.
9. `tags` = `opportunity.tags`.
10. `createdAt` = `updatedAt` = `new Date().toISOString()`.
11. Persistir o projeto no LocalStorage em `mm_projects` (append ou replace se `id` existir).
12. Retornar o objeto `Project`.

---

### `updateChecklistItem`

```typescript
function updateChecklistItem(
  projectId: string,
  itemId: string,
  status: ChecklistStatus
): void
```

**Regra de negócio:**

1. Ler `mm_checklist_[projectId]` do LocalStorage. Se ausente, carregar os itens correspondentes de `checklists.json` como estado inicial.
2. Localizar o item com `id === itemId`.
3. Atualizar `status`.
4. Se `status === "concluido"`, setar `completedAt = new Date().toISOString()`.
5. Se `status !== "concluido"`, limpar `completedAt` (`undefined`).
6. Persistir o array atualizado em `mm_checklist_[projectId]`.
7. Criar e persistir um `LogEvent` em `mm_log_[projectId]` com:
   - `category: "checklist"`
   - `actor: "Ana Lúcia"` (persona fixa no protótipo)
   - `action: "Item '[label]' marcado como [status]"`

---

### `advanceProjectStage`

```typescript
function advanceProjectStage(
  projectId: string,
  targetStage: ProjectStage
): { success: boolean; error?: string }
```

**Retorno:** objeto com `success: true` se a transição é válida, ou `success: false` com mensagem de erro.

**Regra de negócio:**

1. Ler projetos do LocalStorage (`mm_projects`), fallback para `projects.json`.
2. Localizar projeto por `projectId`.
3. Validar a transição de estágio segundo a sequência linear:
   `identificada → qualificada → em_elaboracao → submetida → aprovada`
   - Avanço permitido apenas para o próximo estágio imediato.
   - Transição para `reprovada` é permitida a partir de `submetida` ou `aprovada`.
   - Retrocesso de estágio **não é permitido** no protótipo.
4. Se inválida, retornar `{ success: false, error: "Transição de estágio inválida." }`.
5. Se válida, atualizar `stage` e `updatedAt = new Date().toISOString()`.
6. Persistir no LocalStorage.
7. Criar `LogEvent` com `category: "stage_change"` e `action: "Projeto avançado para [targetStage]"`.
8. Retornar `{ success: true }`.

---

## 6. Estados de UI

| Estado | Contexto | Componente | Mensagem / Comportamento |
|---|---|---|---|
| Loading | Carregamento inicial de dados JSON | Skeleton animado | Cards com placeholder de altura fixa; sem spinner isolado |
| Empty — Radar | Nenhuma oportunidade após filtros | `OpportunityList` | "Nenhuma oportunidade encontrada para os filtros selecionados." + botão "Limpar filtros" |
| Empty — Pipeline | Nenhum projeto criado | `PipelineBoard` | "Seu funil está vazio. Explore o Radar e inicie seu primeiro projeto." + link para `/radar` |
| Empty — Checklist | Nenhum item encontrado | `ChecklistPanel` | "Checklist não disponível para este projeto." |
| Empty — Documentos | Nenhum documento | `DocumentTable` | "Nenhum documento adicionado. Na versão completa, documentos são importados automaticamente via integração." |
| Empty — Log | Nenhum evento | `LogTimeline` | "Nenhuma atividade registrada ainda." |
| Empty — Prestação | Nenhum item de prestação | `ChecklistPanel` | "Prestação de contas disponível após aprovação do projeto." |
| Error — JSON | Falha ao importar mock | Banner global | "Erro ao carregar dados demonstrativos. Verifique os arquivos em `/src/mock`." (visível apenas em desenvolvimento) |
| Aviso de protótipo | Todas as rotas | `PrototypeBanner` | Banner fixo no topo: "Dados demonstrativos · Protótipo para validação de conceito · Integrações via RPA/scraping na versão completa." |
| Confirmação — Avanço de estágio | Workspace | Dialog de confirmação | "Confirmar avanço para [próximo estágio]? Esta ação será registrada no histórico." |
| Sucesso — Projeto criado | Pós-wizard | Toast | "Projeto criado com sucesso! Acompanhe no funil de captação." |

---

## 7. Componentes de UI Mínimos

Localização: `/src/components/`

| Componente | Arquivo sugerido | Descrição |
|---|---|---|
| `PrototypeBanner` | `layout/PrototypeBanner.tsx` | Banner fixo no topo da aplicação com texto de disclaimer. Presente em todas as rotas via layout raiz. |
| `Sidebar` | `layout/Sidebar.tsx` | Navegação lateral com links para Dashboard, Radar e Projetos. Colapsável em tablet. Menu hambúrguer em mobile. |
| `KpiCard` | `dashboard/KpiCard.tsx` | Card de KPI com rótulo, valor principal formatado, subtexto e indicador de tendência (seta + cor). |
| `AlertBanner` | `dashboard/AlertBanner.tsx` | Banner de alerta de prontidão com contagem de pendências e CTA "Ver pendências". |
| `OpportunityCard` | `radar/OpportunityCard.tsx` | Card com título, área, prazo (em dias), valor formatado, badge de score (cor por faixa) e badge de esforço. |
| `OpportunityList` | `radar/OpportunityList.tsx` | Lista de `OpportunityCard` com contagem total, ordenação e estado vazio. |
| `OpportunityFilters` | `radar/OpportunityFilters.tsx` | Barra de filtros: área temática (multi-select), esforço (radio group), prazo máximo (slider de dias), valor mínimo (input numérico), ordenação (select). Botão "Limpar filtros". |
| `OpportunityDetail` | `radar/OpportunityDetail.tsx` | Panel lateral (Sheet) ou seção expandida: requisitos, critérios, diagnóstico de prontidão (ReadinessBadge por documento), botão "Iniciar Projeto". |
| `ReadinessBadge` | `shared/ReadinessBadge.tsx` | Badge com ícone e texto: verde (ok), vermelho (vencido), amarelo (pendente), cinza (não se aplica). |
| `ScoreBadge` | `shared/ScoreBadge.tsx` | Badge circular com valor do score: verde (≥80), amarelo (50–79), vermelho (<50). Label "Aderência". |
| `ProjectCard` | `projects/ProjectCard.tsx` | Card do pipeline: título, área, prazo, badge de risco, badge de estágio, valor estimado, link para workspace. |
| `PipelineBoard` | `projects/PipelineBoard.tsx` | Colunas Kanban com cabeçalho de estágio, contagem de projetos e soma de valores. Scroll horizontal. Fallback para lista agrupada em mobile (< 768px). |
| `ProjectWorkspace` | `projects/ProjectWorkspace.tsx` | Layout com tabs (Visão Geral, Checklist, Documentos, Prestação, Histórico) e cabeçalho com dados principais do projeto. |
| `ChecklistPanel` | `projects/ChecklistPanel.tsx` | Lista de ChecklistItems agrupados por categoria. Cada item tem checkbox (ou toggle de status), label, descrição opcional e badge de status. Barra de progresso no topo. |
| `DocumentTable` | `projects/DocumentTable.tsx` | Tabela responsiva com colunas: Nome, Tipo, Categoria, Status, Data. Ação "Visualizar" (modal com placeholder — sem arquivo real). |
| `LogTimeline` | `projects/LogTimeline.tsx` | Timeline vertical de LogEvents. Cada item: ícone por categoria, actor, action, timestamp relativo (ex: "há 2 dias"). |
| `StageAdvancer` | `projects/StageAdvancer.tsx` | Componente na aba Visão Geral mostrando o estágio atual em stepper visual e botão "Avançar para [próximo estágio]" com Dialog de confirmação. |
| `CreateProjectWizard` | `projects/CreateProjectWizard.tsx` | Dialog modal com 3 steps controlados: (1) Confirmar dados da oportunidade (read-only), (2) Editar título, descrição e valor estimado, (3) Resumo e botão "Criar Projeto". Indicador de progresso de steps no topo. |

---

## 8. Acessibilidade e Responsividade

### Acessibilidade (mínimos para protótipo)

- Todos os elementos interativos (`<button>`, `<a>`, `<input>`, `<select>`) devem ter `aria-label` ou texto visível descritivo.
- Contraste mínimo **WCAG AA** (4.5:1 para texto normal, 3:1 para texto grande) em badges, botões e textos sobre fundos coloridos.
- Navegação por teclado funcional nas tabs do workspace, nos filtros e no wizard modal (Tab, Shift+Tab, Enter, Escape).
- Foco visível em todos os elementos interativos (`focus-visible` com `ring` do Tailwind — nunca remover `outline` sem substituto).
- Imagens decorativas e ícones com `alt=""` ou `aria-hidden="true"`.
- Ícones com significado semântico devem ter `aria-label` ou título adjacente visível.
- Usar elementos HTML semânticos: `<nav>`, `<main>`, `<section>`, `<header>`, `<ul>/<li>` para listas, `<button>` (não `<div onClick>`).
- Modais com `role="dialog"`, `aria-modal="true"` e foco preso dentro do modal enquanto aberto.
- Mensagens de erro e alerta com `role="alert"` ou `aria-live="polite"`.

### Responsividade

| Breakpoint | Comportamento |
|---|---|
| Mobile (< 768px) | Navegação via menu hambúrguer (drawer); pipeline em lista agrupada por estágio; filtros em drawer/sheet; tabelas com scroll horizontal |
| Tablet (768–1023px) | Sidebar colapsável (ícones apenas); pipeline com scroll horizontal entre colunas |
| Desktop (≥ 1024px) | Sidebar fixa expandida; pipeline Kanban em colunas; filtros em barra lateral |
| Demo target: 1280px | Layout principal otimizado para apresentação em laptop; garantir ausência de scroll horizontal indesejado |

**Nota:** Mobile deve ser funcional e sem quebras visuais, mas não é o foco da demo. O critério é "não envergonha" em 375px, não "perfeito".

---

## 9. Critérios de Aceite Técnicos

1. `npm run build` (ou `pnpm build`) executa sem erros de TypeScript ou de compilação Next.js.
2. `npm run lint` passa sem erros (avisos são aceitáveis; erros de `@typescript-eslint` bloqueiam o aceite).
3. Todas as 4 rotas principais (`/`, `/radar`, `/projects`, `/projects/[id]`) renderizam sem erro em desenvolvimento (`npm run dev`) e em build de produção (`npm start`).
4. O fluxo completo de demo é navegável sem erros: Dashboard → Radar → selecionar oportunidade → Iniciar Projeto (wizard 3 steps) → confirmar criação → Pipeline (projeto visível) → Workspace → aba Prestação de Contas.
5. Todos os arquivos JSON em `/src/mock/*.json` são importados com tipagem correta contra os tipos definidos em `/src/types/index.ts` — sem uso de `any` para dados mock.
6. LocalStorage persiste projetos criados e status de checklist entre reloads da página (verificar com F5 pós-criação de projeto).
7. Botão "Resetar Demo" limpa o estado do LocalStorage e o UI reflete os dados originais dos JSONs sem necessidade de limpar manualmente o cache.
8. Nenhuma rota exibe tela em branco ou erro não tratado. Os estados de skeleton (loading), empty state e error estão implementados nas seguintes listas: OpportunityList, PipelineBoard, ChecklistPanel, DocumentTable, LogTimeline.
9. O `PrototypeBanner` é visível em todas as rotas sem exceção.
10. O protótipo funciona sem erros de console nos navegadores Chrome 120+ e Firefox 120+ em desktop.
11. `computeMatchScore` retorna valores entre 0 e 100 para todas as combinações de dados dos JSONs (verificar com testes manuais nas 12+ oportunidades).
12. O wizard de criação de projeto não permite avançar do step 2 sem título preenchido (validação mínima de formulário).

---

## 10. Regras de Copy e Disclaimers

### Banner Global Obrigatório

Texto fixo exibido em `PrototypeBanner`, visível em todas as rotas via layout raiz (`/src/app/layout.tsx`):

> **Dados demonstrativos · Protótipo para validação de conceito · As integrações com sistemas públicos serão realizadas via RPA e scraping automatizado na versão completa do produto.**

Estilo: fundo em `amber-50`, borda inferior em `amber-200`, ícone de informação, texto pequeno centralizado. Não deve ser fechável (sem botão de dismiss).

### Regras de Copy

| Regra | Correto | Incorreto |
|---|---|---|
| Sistemas públicos | "portais de transferências governamentais", "sistemas públicos" | "SICONV", "Transferegov", nomes específicos de sistemas |
| Integrações | "integrações via RPA e scraping na versão completa" | "API", "endpoint", "integração direta com X" |
| Valores monetários | `R$ 1.500.000` (formatado com `Intl.NumberFormat('pt-BR')`) | `1500000`, `R$1.5M` |
| Datas na UI | `dd/mm/yyyy` (ex: `15/04/2025`) | `04-15-2025`, `Apr 15` |
| Datas nos JSONs | ISO 8601 (`YYYY-MM-DD` ou `YYYY-MM-DDTHH:mm:ssZ`) | Qualquer outro formato |
| Labels de estágio | "Em Elaboração", "Submetida", "Aprovada" (capitalize) | "em_elaboracao", "EM_ELABORACAO" |
| Score | `"92% de aderência ao perfil"` | `"score: 92"`, `"92 pontos"` |
| Documentos vencidos | Texto vermelho + ícone de alerta | Apenas texto cinza |
| Documentos pendentes | Texto âmbar/amarelo + ícone de atenção | Apenas texto sem destaque |
| Documentos OK | Texto verde + ícone de check | Texto sem destaque |
| Empty states | Referenciar "versão completa" para contextualizar limitações | Deixar mensagem sem contexto |
| Linguagem técnica visível | Evitar "API", "banco de dados", "endpoint", "JSON" nos textos da UI | Usar esses termos na UI voltada ao usuário |
| Regulamentações | Não mencionar nomes de leis, portarias, resoluções ou normas específicas | Citar "Lei X.XXX/YYYY", portarias específicas |

### Texto Padrão para "Ação Simulada" (upload, visualização de documento)

Quando o usuário tenta realizar uma ação que seria real na versão completa (ex: visualizar documento, baixar arquivo):

> "Esta funcionalidade estará disponível na versão completa, com documentos integrados automaticamente via importação de sistemas públicos."

Exibir como tooltip ou modal simples — nunca como erro.

### Texto Padrão para Funcionalidades Futuras

Em componentes onde a funcionalidade não está implementada no protótipo:

> "Disponível na versão completa."

Exibir como badge ou label discreto, não como mensagem de erro.
