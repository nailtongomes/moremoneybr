# PRD — MoreMoney: Plataforma de Captação de Recursos Públicos
> Versão 0.1 — Protótipo para validação com investidores

---

## 1. Resumo Executivo

MoreMoney é uma plataforma que transforma a captação de recursos públicos — hoje reativa, manual e dependente de pessoas — em um processo estruturado, contínuo e estratégico para prefeituras e entidades públicas. O produto combina um radar inteligente de oportunidades (rankeadas por aderência ao perfil da entidade), um CRM de captação com funil visual e um workspace de execução e prestação de contas, entregando ao gestor público pela primeira vez a resposta para "quanto dinheiro estamos deixando na mesa e por quê". Esta versão é um protótipo com dados simulados, construído para demonstrar visão de produto e experiência de uso a potenciais investidores e validar as hipóteses centrais do negócio.

---

## 2. Problema e Dores Atuais

- **Descoberta tardia e acidental:** Editais são encontrados por acaso — e-mails, grupos de WhatsApp, indicações — com dias ou horas antes do prazo, tornando qualquer elaboração séria inviável.
- **Sem diagnóstico de prontidão:** A entidade não sabe em tempo real quais documentos estão vencidos ou quais pendências a impedem de participar de oportunidades que seriam perfeitas para seu perfil.
- **Captação como evento, não como processo:** Não existe funil, pipeline ou visão de estágio. Cada oportunidade é tratada de forma isolada, sem gestão contínua ou rastreabilidade histórica.
- **Ausência de critério de priorização:** Quando múltiplas oportunidades surgem ao mesmo tempo, não há como avaliar objetivamente quais perseguir — a decisão é intuitiva e política, não baseada em dados.
- **Execução sem monitoramento:** Recursos aprovados são executados sem controle estruturado, e a prestação de contas vira uma correria no final do convênio com risco real de devolução ou sanção.
- **Dependência de pessoas-chave:** O processo existe na cabeça de um ou dois servidores. Quando saem, o conhecimento vai junto — sem institucionalização, sem memória organizacional.

---

## 3. Usuário-Alvo

### Persona Primária — Ana Lúcia, Assessora de Captação

| Campo | Detalhe |
|---|---|
| Cargo | Assessora de Projetos e Captação de Recursos |
| Contexto | Prefeitura de médio porte (40k–150k habitantes). Equipe de 2 pessoas. Responde ao Secretário de Planejamento. |
| Ferramentas atuais | Planilhas Excel, grupos de WhatsApp, e-mails, visitas manuais a portais governamentais |
| Frustrações centrais | Descobre editais com menos de 2 semanas de prazo; não tem visão do pipeline; sofre pressão quando oportunidades são perdidas; prepara projetos do zero sem modelo |
| Objetivo | Transformar captação em processo previsível e apresentar resultados mensuráveis ao prefeito |
| Motivação para adotar | Economizar tempo de busca, antecipar prazos e ter argumentos técnicos para priorização |

### Stakeholder Secundário 1 — Secretário de Planejamento

Toma decisões sobre quais projetos priorizar e precisa de visão macro do funil de captação para subsidiar decisões orçamentárias e políticas. Não opera o sistema, mas consulta o Dashboard e os relatórios de pipeline.

### Stakeholder Secundário 2 — Controladoria / Departamento Jurídico

Responsável por conformidade documental e prestação de contas. Precisa de rastreabilidade de documentos, alertas de vencimento de certidões e histórico de ações por projeto para auditorias e verificações internas.

---

## 4. Proposta de Valor

**MoreMoney é o primeiro motor de geração de receita para o setor público: transforma captação de recursos de um processo reativo e dependente de pessoas em um funil contínuo, estratégico e rastreável.**

### Benefícios Mensuráveis

| Dimensão | Benefício | Referência de medição |
|---|---|---|
| **Tempo** | Redução de até 70% no tempo gasto em buscas manuais, com radar automatizado que prioriza oportunidades por aderência ao perfil | Horas/semana gastas em busca antes vs. depois |
| **Risco** | Redução do risco de exclusão por pendência documental com diagnóstico de prontidão que antecipa bloqueios semanas antes do prazo | % de oportunidades perdidas por pendência documental |
| **Organização** | Substituição de planilhas e e-mails dispersos por um CRM visual com funil de 5 estágios, rastreando cada oportunidade do mapeamento à prestação de contas | Número de projetos gerenciados simultaneamente sem perda de rastreabilidade |

---

## 5. Escopo do Protótipo

### O que inclui

- Dashboard com KPIs do funil, alertas de prontidão institucional e resumo de projetos ativos
- Radar de oportunidades com score de aderência ao perfil da entidade, filtros e ordenação
- Diagnóstico de participação por oportunidade (documentos OK / bloqueados / pendentes)
- Pipeline CRM com 5 estágios: Identificada → Qualificada → Em Elaboração → Submetida → Aprovada
- Fluxo de criação de projeto a partir de uma oportunidade via modal wizard (3 etapas)
- Workspace de projeto com checklist de elaboração, lista de documentos (simulados) e log de eventos
- Aba de prestação de contas dentro do workspace com checklist de execução e progresso visual
- Dados 100% simulados via arquivos JSON estáticos — sem chamadas a APIs externas
- Persistência de estado via LocalStorage para manter a demo fluida entre navegações
- Banner de protótipo visível em todas as telas com disclaimer de dados demonstrativos

### O que não inclui

- Autenticação ou gestão de usuários real
- Backend, banco de dados ou qualquer infraestrutura de servidor
- Integração com sistemas públicos (mencionados genericamente como "via RPA/scraping na versão completa")
- Scraping, RPA ou coleta de dados reais de qualquer fonte
- Upload real de arquivos ou geração de documentos
- Notificações por e-mail, push ou SMS
- Multi-tenant (múltiplas prefeituras em um mesmo ambiente)
- Módulo financeiro real (pagamentos, notas fiscais, liquidações)
- Relatórios exportáveis em PDF ou Excel

---

## 6. Jornada de Demo para Investidor

> **Duração estimada:** conduzida em 8–12 minutos. O apresentador navega o sistema em tempo real.

**Passo 1 — Abertura: o diagnóstico em números (Dashboard)**
O investidor vê o Dashboard com KPIs: "R$ 4,2M em oportunidades mapeadas", "3 projetos com prazo nos próximos 15 dias", "Funil: 8 oportunidades identificadas, 3 em elaboração, 1 aprovada". A tela comunica instantaneamente que existe um processo acontecendo.

**Passo 2 — Alerta de prontidão: o sistema sabe o que te bloqueia**
Um banner de alerta no Dashboard destaca: "⚠ 2 oportunidades bloqueadas por pendências documentais". O apresentador clica no alerta. Abre o painel de diagnóstico institucional com certidões vencidas destacadas em vermelho e documentos pendentes em amarelo.

> **MOMENTO UAU #1:** *"O sistema não apenas lista oportunidades — ele diz exatamente o que está impedindo você de participar hoje."*

**Passo 3 — Radar: as oportunidades certas para o seu perfil**
Navega para /radar. O investidor vê uma lista rankeada com scores de aderência: "92% aderente ao seu perfil", "78%", "61%". Cada card exibe valor potencial, prazo, área temática e nível de esforço.

**Passo 4 — Filtragem em tempo real**
O apresentador aplica filtro por área "Infraestrutura" e ordena por score decrescente. A lista se reorganiza instantaneamente. "Em 10 segundos, a entidade sabe quais oportunidades realmente valem o esforço."

> **MOMENTO UAU #2:** *"Isso é o que um analista levaria horas pesquisando manualmente — entregue em segundos, priorizado pelo perfil da entidade."*

**Passo 5 — Diagnóstico de participação por oportunidade**
Clica na oportunidade de maior score. Abre o painel de detalhe com requisitos, critérios e um bloco de diagnóstico: "✓ Área temática compatível", "✓ Certidão Fiscal OK", "✗ Certidão Previdenciária vencida — atualizar antes de 15/04", "✗ Plano de Trabalho não elaborado".

**Passo 6 — Criação de projeto via wizard**
Clica em "Iniciar Projeto". Um modal wizard de 3 etapas aparece: (1) confirma dados da oportunidade pré-preenchidos, (2) edita nome e valor estimado, (3) revisa e confirma. O projeto é criado com checklist automático e aparece no pipeline.

**Passo 7 — CRM: o funil de captação como processo**
Navega para /projects. O investidor vê o pipeline Kanban com projetos em todas as colunas — Identificada, Qualificada, Em Elaboração, Submetida, Aprovada — com valores acumulados por coluna.

> **MOMENTO UAU #3:** *"Pela primeira vez, a prefeitura tem um funil de captação. Exatamente como uma empresa trata seu pipeline de vendas."*

**Passo 8 — Workspace: execução com rastreabilidade**
Abre o workspace do projeto em elaboração (/projects/[id]). Mostra checklist com 7 itens — 3 concluídos, 2 em andamento, 2 pendentes — documentos com status e uma timeline de eventos com timestamps e responsáveis.

**Passo 9 — Prestação de contas: fim do sufoco no encerramento**
Acessa a aba "Prestação de Contas". Exibe checklist de execução com barra de progresso (60% concluído), itens com prazos e um log de comprovantes simulados. "Tudo o que seria coletado durante a execução, não na correria do fim."

**Passo 10 — Fechamento: a visão completa**
Retorna ao Dashboard. O apresentador fecha: *"O que vocês viram — do radar ao comprovante — é um fluxo único, contínuo e rastreável. Na versão real, alimentado automaticamente por sistemas públicos via RPA e scraping. Hoje é protótipo. O modelo de negócio: comissão sobre o recurso viabilizado — alinhamento total com o sucesso do cliente."*

---

## 7. Hipóteses a Validar com o Protótipo

| # | Hipótese | Forma de validação |
|---|---|---|
| H1 | Investidores e gestores públicos compreendem a proposta de valor (radar + CRM + execução) sem explicação técnica adicional após ver o protótipo | Pergunta aberta pós-demo: "O que esse produto faz?" |
| H2 | O score de aderência é percebido como o diferencial central e gera interesse espontâneo sem necessidade de explicação | Observação durante a demo: o investidor comenta o score sem ser provocado |
| H3 | Gestores públicos reconhecem imediatamente os problemas representados (descoberta tardia, bloqueio documental, falta de pipeline) como situações que vivem | Reação durante o passo 2 (alerta) e passo 3 (radar) — expressão verbal de reconhecimento |
| H4 | O fluxo do radar ao workspace de prestação de contas é intuitivo o suficiente para ser navegado sem orientação por um usuário-alvo | Teste de usabilidade: Ana Lúcia (persona) navega sem assistência e completa o fluxo |
| H5 | Após a demo, ao menos 60% dos investidores e 70% dos gestores públicos expressam interesse em follow-up ou piloto | Registro pós-reunião: solicitação de reunião de follow-up ou manifestação de interesse em beta |

---

## 8. Métricas de Sucesso do Demo

| Métrica | Alvo mínimo | Como medir |
|---|---|---|
| Compreensão da proposta de valor | ≥ 80% descrevem corretamente após a demo | Pergunta aberta pós-demo |
| Momento uau identificado espontaneamente | ≥ 70% citam o score ou o alerta de bloqueio sem ser perguntados | Observação e registro durante a sessão |
| Clareza da jornada (navegação sem assistência) | ≥ 85% completam o fluxo principal sem orientação | Teste com usuário-alvo (persona) |
| Intenção de follow-up — investidores | ≥ 50% solicitam reunião de aprofundamento | Registro pós-reunião |
| Intenção de piloto — gestores públicos | ≥ 60% expressam interesse em participar de beta | Registro pós-demo com cliente potencial |
| NPS da experiência de demo | ≥ 40 | Survey de 1 pergunta enviado imediatamente após a sessão |

---

## 9. Riscos do Protótipo + Mitigação

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| Protótipo parecer "real demais" e gerar expectativa de entrega imediata | Alta | Alto | Banner de disclaimer visível em todas as telas; apresentador contextualiza a fase no início da demo ("o que vocês verão é um protótipo para validação de conceito") |
| Audiência questionar integrações específicas com sistemas públicos por nome | Média | Médio | Nunca mencionar sistemas por nome; usar "sistemas públicos via RPA e scraping"; ter resposta padrão preparada: "O mapeamento de sistemas faz parte do escopo técnico da versão 1" |
| Dados fictícios percebidos como inverossímeis ou exagerados | Média | Médio | Calibrar valores, nomes de oportunidades e contextos com referências reais do setor público; evitar valores absurdos (nem muito baixos nem milionários sem contexto) |
| Perguntas sobre modelo de negócio desviarem o foco da experiência de produto | Média | Médio | Ter material separado (slide ou one-pager) para modelo de negócio; redirecionar: "vamos fechar o fluxo da demo e depois entramos nos números" |
| Navegação perder estado entre páginas e quebrar o fluxo | Baixa | Alto | Usar LocalStorage para persistência de sessão; testar o fluxo completo antes de cada demo; ter botão "Resetar Demo" discreto mas acessível |
| Questões sobre privacidade e uso de dados de prefeituras reais | Baixa | Médio | Esclarecer que o protótipo usa apenas dados fictícios; na versão real, o modelo de dados e privacidade será desenhado com assessoria jurídica |

---

## 10. Critérios de Aceite do Protótipo (Alto Nível)

1. O Dashboard exibe KPIs do funil (oportunidades por estágio, valor total mapeado, projetos com prazo próximo) e o alerta de prontidão sem erros de renderização.
2. O Radar lista pelo menos 12 oportunidades com score calculado, exibe filtros funcionais (área, prazo, esforço, valor) e permite ordenação por score, prazo e valor.
3. O diagnóstico de participação por oportunidade exibe corretamente quais documentos estão OK, vencidos ou pendentes com base no perfil da entidade.
4. O fluxo de criação de projeto via wizard funciona de ponta a ponta: selecionar oportunidade → abrir wizard → confirmar → projeto aparece no pipeline na coluna "Identificada".
5. O pipeline CRM exibe projetos distribuídos em ao menos 4 estágios diferentes, com valores acumulados por coluna e ação para avançar o estágio do projeto.
6. O workspace de projeto exibe checklist interativo (status atualizável), lista de documentos simulados e timeline de eventos com timestamps.
7. A aba de prestação de contas exibe checklist de execução com barra de progresso visual e pelo menos 3 itens de log simulados.
8. Nenhuma rota retorna tela em branco ou erro não tratado; estados de carregamento (skeleton) e tela vazia (empty state com orientação) estão implementados em todas as listas.
