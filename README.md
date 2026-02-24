# MoreMoney - Plataforma de Captação de Recursos

> Protótipo para validação de conceito com investidores

## Sobre o Projeto

MoreMoney é uma plataforma que transforma a captação de recursos públicos de um processo reativo e manual em um fluxo estruturado, contínuo e estratégico para prefeituras e entidades públicas.

### Principais Funcionalidades

- **Radar Inteligente de Oportunidades** com score de aderência ao perfil da entidade
- **Diagnóstico de Prontidão Institucional** mostrando quais documentos bloqueiam a participação
- **Pipeline CRM de Captação** com visão Kanban por estágio
- **Workspace de Projeto** com checklist de elaboração e prestação de contas
- **Histórico de Atividades** com timeline de eventos

## Stack Tecnológica

- **Next.js 14+** com App Router
- **TypeScript** (strict mode)
- **Tailwind CSS** para estilização
- **shadcn/ui** para componentes base
- **Lucide React** para ícones
- **Recharts** para gráficos (Dashboard)

## Requisitos

- Node.js >= 18
- npm ou pnpm

## Como Rodar Localmente

1. **Instalar dependências:**

```bash
npm install
```

2. **Rodar em modo desenvolvimento:**

```bash
npm run dev
```

3. **Abrir no navegador:**

```
http://localhost:3000
```

## Como Fazer Build de Produção

```bash
npm run build
npm start
```

O build será criado em `.next/` e o servidor rodará na porta 3000.

## Como Fazer Deploy na Vercel

### Opção 1: Via CLI

```bash
npm install -g vercel
vercel
```

### Opção 2: Via Interface Web

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub
3. Clique em "New Project"
4. Selecione este repositório
5. Clique em "Deploy"

**Não é necessário configurar variáveis de ambiente.** Todos os dados são simulados via arquivos JSON estáticos.

## Estrutura do Projeto

```
/src
  /app                    # Páginas Next.js (App Router)
    /                     # Dashboard
    /radar                # Radar de oportunidades
    /projects             # Pipeline CRM
    /projects/[id]        # Workspace do projeto
  /components
    /layout               # Sidebar, PrototypeBanner
    /dashboard            # Componentes do Dashboard
    /radar                # Componentes do Radar
    /projects             # Componentes de Projetos
    /shared               # Componentes reutilizáveis
    /ui                   # Componentes base (shadcn/ui)
  /lib
    logic.ts              # Funções de lógica de negócio
    utils.ts              # Utilitários (formatação, etc)
  /types
    index.ts              # Tipos TypeScript
  /mock                   # Dados JSON simulados
    entity-profile.json
    opportunities.json
    projects.json
    checklists.json
    documents.json
    log-events.json
  /hooks
    useData.ts            # Hook para carregar dados
```

## Funcionalidades Implementadas

### ✅ Dashboard
- KPIs do funil (oportunidades mapeadas, projetos ativos, prazos próximos, taxa de conversão)
- Alerta de prontidão institucional (certidões vencidas/pendentes)
- Lista de projetos recentes
- Visão consolidada do funil

### ✅ Radar de Oportunidades
- Lista rankeada com score de aderência (0-100)
- Filtros por área temática, nível de esforço, valor mínimo
- Ordenação por score, prazo ou valor
- Detalhe da oportunidade com diagnóstico de prontidão
- Botão "Iniciar Projeto" que abre wizard de 3 etapas

### ✅ Pipeline CRM
- Visão Kanban por estágio (Identificada → Qualificada → Em Elaboração → Submetida → Aprovada)
- Cards de projeto com valor, prazo e nível de risco
- Soma de valores por coluna
- Scroll horizontal responsivo

### ✅ Workspace do Projeto
- **Visão Geral:** resumo, stepper de estágios, botão de avanço
- **Checklist de Elaboração:** itens interativos com barra de progresso
- **Documentos:** tabela simulada com status e datas
- **Prestação de Contas:** checklist de execução (disponível após aprovação)
- **Histórico:** timeline de eventos com timestamps

### ✅ Wizard de Criação de Projeto
- 3 etapas: confirmar oportunidade → editar dados → revisar e criar
- Validação de título obrigatório
- Criação de projeto com log inicial no LocalStorage

### ✅ Persistência LocalStorage
- Projetos criados persistem entre reloads
- Status de checklist atualizado persiste
- Log de eventos persiste
- Botão "Resetar Demo" no footer da sidebar

## Dados Simulados

Todos os dados são carregados de arquivos JSON em `/src/mock/`. Não há backend, APIs ou banco de dados.

- **12 oportunidades** (diversas áreas temáticas, prazos e valores)
- **7 projetos** distribuídos por diferentes estágios
- **Perfil da entidade** com 10 documentos de prontidão (2 vencidos, 1 pendente)
- **Checklists** de elaboração e prestação de contas
- **Documentos e logs** para os projetos

## Lógica de Negócio

### Score de Aderência (0-100)

- Área temática compatível: +40 pontos
- Cobertura de documentos necessários: 0-30 pontos
- Prazo > 30 dias: +15 | 15-30 dias: +8 | < 15 dias: 0
- Esforço baixo: +15 | médio: +8 | alto: 0

### Nível de Risco do Projeto

- **Alto:** <10 dias até prazo E >3 itens obrigatórios pendentes, OU prazo vencido
- **Médio:** <20 dias até prazo OU >2 itens obrigatórios pendentes
- **Baixo:** demais casos

### Avanço de Estágio

Linear e sequencial:
`Identificada → Qualificada → Em Elaboração → Submetida → Aprovada`

Não é permitido pular ou retroceder estágios (exceto para "Reprovada" a partir de "Submetida" ou "Aprovada").

## Navegação

- **Dashboard (/)**: Visão geral do funil
- **Radar (/radar)**: Oportunidades rankeadas
- **Projetos (/projects)**: Pipeline Kanban
- **Workspace (/projects/[id])**: Detalhes e gestão do projeto

## Observações Importantes

### Protótipo para Investidores

Este é um **protótipo funcional** com dados simulados. Não contém:

- Autenticação de usuários
- Backend ou banco de dados
- Integrações com sistemas públicos reais
- Upload real de arquivos
- Notificações por e-mail ou SMS
- Multi-tenancy

### Banner de Disclaimer

Todas as telas exibem um banner fixo no topo informando que:

- Os dados são demonstrativos
- É um protótipo para validação de conceito
- As integrações com sistemas públicos serão feitas via RPA e scraping na versão completa

### Botão "Resetar Demo"

No footer da sidebar, há um botão que limpa todos os dados do LocalStorage e recarrega a página, restaurando o estado inicial dos JSONs.

## Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Rodar build de produção
npm start

# Lint
npm run lint
```

## Contato

Para dúvidas ou sugestões sobre o protótipo, entre em contato com a equipe MoreMoney.

---

**🤖 Protótipo construído para demonstração de conceito e validação com investidores.**
