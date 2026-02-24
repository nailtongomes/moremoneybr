# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**MoreMoney** is a platform that transforms public funding acquisition for Brazilian municipalities (prefeituras) from a reactive, manual process into a structured, continuous, and strategic pipeline. The product combines:
- **Smart Opportunity Radar** with match scoring by entity profile
- **Funding Acquisition CRM** with visual pipeline (Kanban-style funnel)
- **Execution & Accountability Workspace** for approved projects

This is a **prototype for investor validation** using 100% simulated data in JSON files (no backend, no real APIs).

## Core Value Proposition

The platform addresses critical pain points for municipal governments:
- Late discovery of funding opportunities (via WhatsApp, email, chance)
- No institutional readiness diagnosis (expired certifications blocking participation)
- Lack of prioritization criteria for multiple simultaneous opportunities
- Funding treated as isolated events rather than a managed pipeline
- Dependency on key personnel without institutional memory

**Key differentiator:** The match score algorithm that ranks opportunities by profile adherence, showing municipalities exactly which funding opportunities align with their profile and what's blocking participation.

## Tech Stack (from spec.md)

| Component | Technology |
|---|---|
| Framework | Next.js 14+ with **App Router** |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS + shadcn/ui |
| Icons | Lucide React |
| Charts | Recharts (for Dashboard KPIs) |
| Data | JSON files in `/src/mock/*.json` (no backend) |
| Persistence | LocalStorage for demo state |
| Authentication | None (direct access to Dashboard) |

## Project Structure (to be implemented)

```
/src
  /app                    # Next.js App Router pages
    /                     # Dashboard with KPIs and alerts
    /radar                # Opportunity list with filters and scoring
    /projects             # Pipeline CRM (Kanban view)
    /projects/[id]        # Project workspace with tabs
  /components
    /layout               # Sidebar, PrototypeBanner
    /dashboard            # KpiCard, AlertBanner
    /radar                # OpportunityCard, OpportunityFilters, OpportunityDetail
    /projects             # ProjectCard, PipelineBoard, ProjectWorkspace
                          # ChecklistPanel, DocumentTable, LogTimeline
                          # CreateProjectWizard, StageAdvancer
    /shared               # ReadinessBadge, ScoreBadge
  /types
    index.ts              # All TypeScript types (see Data Model below)
  /lib
    logic.ts              # Core business logic functions
  /mock                   # JSON data files
    opportunities.json
    projects.json
    entity-profile.json
    checklists.json
    documents.json
    log-events.json
```

## Data Model (Core Types)

All types defined in `/src/types/index.ts`:

**EntityProfile**: The municipality/entity using the system
- Includes `readinessDocuments` array with certification status (`ok`, `vencido`, `pendente`)
- `thematicAreas`: areas of focus (infrastructure, education, health, environment)

**Opportunity**: Funding opportunity from government programs
- `matchScore` (0-100) computed at runtime, NOT stored in JSON
- Includes `requiredDocuments`, `eligibilityCriteria`, `deadline`, `effortLevel`

**Project**: Created from an Opportunity via wizard
- Stages: `identificada` → `qualificada` → `em_elaboracao` → `submetida` → `aprovada`
- `riskLevel` computed at runtime based on deadline and pending required checklist items

**ChecklistItem**: Tasks for project elaboration or accountability
- Categories: `elaboracao` (project preparation) or `prestacao` (accountability)
- Statuses: `pendente`, `em_andamento`, `concluido`, `bloqueado`

**DocumentItem**: Simulated project documents
- Categories: `elaboracao`, `prestacao`, `habilitacao`

**LogEvent**: Timeline of project actions
- Categories: `stage_change`, `checklist`, `document`, `comment`, `alert`

See spec.md:69-211 for complete type definitions.

## Core Business Logic (in /src/lib/logic.ts)

### `computeMatchScore(opportunity, profile): number`
Returns 0-100 score for opportunity-to-entity fit. Algorithm (spec.md:407-432):
- Thematic area match: +40 points
- Document coverage (required docs available with status "ok"): 0-30 points
- Deadline cushion (>30 days: +15, 15-30 days: +8, <15 days: 0)
- Effort level (baixo: +15, medio: +8, alto: 0)

### `computeProjectRisk(project, checklist): RiskLevel`
Returns "baixo" | "medio" | "alto" based on:
- Days until deadline
- Count of pending required checklist items
- **Alto**: <10 days AND >3 pending required items, OR deadline passed
- **Médio**: <20 days OR >2 pending required items
- **Baixo**: all other cases

### `createProjectFromOpportunity(opportunity, profile, overrides?): Project`
Creates Project from Opportunity with:
- Auto-generated ID: `"proj-" + Date.now()`
- Initial stage: `identificada`
- Persists to LocalStorage key `mm_projects`
- Creates initial LogEvent

### `updateChecklistItem(projectId, itemId, status): void`
Updates checklist item status with:
- LocalStorage persistence (`mm_checklist_[projectId]`)
- Auto-sets `completedAt` when status becomes `concluido`
- Creates LogEvent for the change

### `advanceProjectStage(projectId, targetStage): {success, error?}`
Validates and advances project through linear stage progression:
- Validates stage transitions (no skipping, no backwards except to `reprovada`)
- Updates `updatedAt` timestamp
- Creates stage_change LogEvent
- Returns success/failure with error message

## Key User Flows

### 1. Investor Demo Journey (8-12 minutes, spec.md:90-128)
1. Dashboard → Show KPIs (R$ 4.2M mapped, 3 deadlines in 15 days)
2. Alert → Click readiness alert, show expired certifications blocking participation
3. Radar → List ranked opportunities with 92%, 78%, 61% match scores
4. Filters → Apply thematic area filter, re-sort by score
5. Detail → Click opportunity, show participation diagnosis (docs OK/blocked)
6. Wizard → "Iniciar Projeto" 3-step wizard (confirm opportunity → edit details → create)
7. Pipeline → View Kanban with projects across all stages
8. Workspace → Open project, show checklist progress
9. Accountability → Navigate to "Prestação de Contas" tab with execution checklist
10. Dashboard → Return to overview, close with value prop

### 2. Creating a Project from Opportunity
Radar → Select Opportunity → Click "Iniciar Projeto" → 3-step wizard modal:
- Step 1: Confirm pre-filled opportunity data (read-only)
- Step 2: Edit project title, description, estimated value
- Step 3: Review summary → "Criar Projeto" button
→ Project appears in Pipeline at "Identificada" stage with auto-generated checklist

### 3. Project Workspace Navigation
Projects → Pipeline (Kanban) → Click Project Card → Workspace with tabs:
- **Visão Geral**: Project summary, stage stepper, "Advance Stage" button
- **Checklist de Elaboração**: Interactive checklist with progress bar
- **Documentos**: Simulated document table
- **Prestação de Contas**: Accountability checklist (available when stage ≥ "aprovada")
- **Histórico**: Timeline of all project events

## Critical Implementation Rules

### Data & State
- **All data originates from `/src/mock/*.json` files** - zero external API calls
- Use LocalStorage keys prefixed with `mm_*` for demo persistence
- Implement "Resetar Demo" button that clears LocalStorage and reloads from JSONs
- `matchScore` and `riskLevel` are ALWAYS computed at runtime, never stored in JSON

### UI/UX Requirements
- **PrototypeBanner** must be visible on ALL routes (spec.md:630-636): amber background, disclaimer text about simulated data and future RPA/scraping integrations
- All monetary values formatted as `R$ 1.500.000` using `Intl.NumberFormat('pt-BR')`
- All dates in UI as `dd/mm/yyyy` (e.g., `15/04/2025`)
- All dates in JSONs as ISO 8601 (`YYYY-MM-DD` or `YYYY-MM-DDTHH:mm:ssZ`)
- Stage labels capitalized: "Em Elaboração", "Submetida", "Aprovada" (not `em_elaboracao`)
- Score displayed as `"92% de aderência ao perfil"` (not "score: 92" or "92 pontos")

### Readiness Status Colors (spec.md:571)
- **OK**: Green with checkmark icon
- **Vencido** (expired): Red with alert icon
- **Pendente** (pending): Amber/yellow with attention icon
- **Não se aplica**: Gray

### Copy Guidelines (spec.md:638-671)
- ✅ Use: "portais de transferências governamentais", "sistemas públicos"
- ❌ Never mention: "SICONV", "Transferegov", specific system names
- ✅ Use: "integrações via RPA e scraping na versão completa"
- ❌ Never use in UI: "API", "endpoint", "banco de dados", "JSON"
- For disabled actions: "Esta funcionalidade estará disponível na versão completa, com documentos integrados automaticamente via importação de sistemas públicos."

### Responsiveness (spec.md:599-607)
- **Mobile (<768px)**: Hamburger menu, pipeline as grouped list, filters in drawer
- **Tablet (768-1023px)**: Collapsible sidebar, pipeline with horizontal scroll
- **Desktop (≥1024px)**: Fixed expanded sidebar, full Kanban columns
- **Demo target**: 1280px optimized for laptop presentations

### Accessibility Minimums (spec.md:583-597)
- All interactive elements have `aria-label` or visible descriptive text
- WCAG AA contrast (4.5:1 for text, 3:1 for large text)
- Keyboard navigation in tabs, filters, wizard (Tab, Shift+Tab, Enter, Escape)
- Visible focus rings (`focus-visible` with Tailwind `ring`)
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<button>` (not `<div onClick>`)
- Modals with `role="dialog"`, `aria-modal="true"`, focus trap
- Alerts with `role="alert"` or `aria-live="polite"`

## Acceptance Criteria (spec.md:612-625)

Build & Runtime:
- ✅ `npm run build` passes without TypeScript or Next.js errors
- ✅ `npm run lint` passes (warnings OK, errors block)
- ✅ All 4 routes render without errors: `/`, `/radar`, `/projects`, `/projects/[id]`
- ✅ No blank screens or unhandled errors
- ✅ Works in Chrome 120+ and Firefox 120+

Demo Flow:
- ✅ Complete journey: Dashboard → Radar → Create Project (3-step wizard) → Pipeline → Workspace → Prestação tab
- ✅ LocalStorage persists projects and checklist state across page reloads (F5)
- ✅ "Resetar Demo" button restores original JSON state

Data & Logic:
- ✅ All JSON imports typed against `/src/types/index.ts` (no `any`)
- ✅ `computeMatchScore` returns 0-100 for all opportunities
- ✅ Wizard validation: cannot proceed from step 2 without title

UI States:
- ✅ Loading skeletons implemented
- ✅ Empty states with helpful messages and CTAs
- ✅ PrototypeBanner visible on all routes

## JSON Data Requirements

### `/src/mock/opportunities.json` (Opportunity[])
- Minimum 12 items
- At least 4 distinct thematic areas
- Deadlines spread 7-120 days from 2025-03-01
- Values: R$ 150k - R$ 5M
- Effort levels distributed: 3 baixo, 4 medio, 3 alto
- At least 2 with `status: "encerrada"` or `"suspensa"`
- **DO NOT include `matchScore` in JSON** (computed at runtime)

### `/src/mock/projects.json` (Project[])
- Minimum 6 items
- At least 1 project per stage (identificada, qualificada, em_elaboracao, submetida, aprovada)
- At least 1 with deadline <10 days (to demo high risk)
- All `opportunityId` must reference valid IDs from opportunities.json
- **DO NOT include `riskLevel` in JSON** (computed at runtime)

### `/src/mock/entity-profile.json` (EntityProfile - single object)
- Minimum 8 `readinessDocuments`
- At least 2 with `status: "vencido"` or `"pendente"` (to trigger alerts)

### `/src/mock/checklists.json` (ChecklistItem[])
- Minimum 5 `elaboracao` + 5 `prestacao` items per project in stage ≥ "em_elaboracao"
- At least 3 projects covered

### `/src/mock/documents.json` (DocumentItem[])
- Minimum 3 documents per project in stage ≥ "em_elaboracao"

### `/src/mock/log-events.json` (LogEvent[])
- Minimum 5 events per project in stage ≥ "em_elaboracao"
- At least 1 of each category: `stage_change`, `checklist`, `document`

See spec.md:217-397 for detailed JSON schemas and examples.

## Development Workflow

### Starting Development
```bash
npm install          # or pnpm install
npm run dev          # Start dev server at http://localhost:3000
```

### Building for Production
```bash
npm run build        # Must pass without errors (acceptance criteria)
npm run lint         # Must pass without errors
npm start            # Serve production build
```

### Testing Demo Flow
1. Navigate to `/` (Dashboard) - verify KPIs and alerts
2. Click alert banner - verify readiness diagnosis panel opens
3. Navigate to `/radar` - verify opportunities with scores
4. Apply filters - verify list updates
5. Click opportunity - verify detail panel with diagnosis
6. Click "Iniciar Projeto" - complete 3-step wizard
7. Verify project appears in `/projects` pipeline
8. Click project card - verify workspace tabs
9. Toggle checklist items - verify persistence
10. Click "Resetar Demo" - verify state resets to JSON baseline

## Common Pitfalls to Avoid

1. **Never compute `matchScore` or `riskLevel` in JSON files** - always compute at runtime
2. **Never mention specific Brazilian government system names** (SICONV, Transferegov, etc.) - use generic "sistemas públicos"
3. **Never store dates in UI format** (`dd/mm/yyyy`) in JSONs - always ISO 8601
4. **Never allow stage transitions to skip or go backwards** (except `reprovada` from `submetida`/`aprovada`)
5. **Never use technical jargon** ("API", "endpoint", "JSON") in user-facing copy
6. **Never implement real file uploads** - show placeholder modal with "Disponível na versão completa"
7. **Never omit the PrototypeBanner** - must be visible on all routes
8. **Never use `any` type** for mock data - always type against `/src/types/index.ts`

## Reference Documents

- **prd.md** (lines 1-179): Product requirements, user personas, value proposition, demo journey
- **problem.md** (lines 1-475): Problem statement, market gaps, business model, positioning
- **spec.md** (lines 1-671): Complete technical specification, data model, UI components, acceptance criteria

When implementing features, always cross-reference these documents for business context and technical constraints.
