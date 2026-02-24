"use client"

import {
  AlertCircle,
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  FileSearch,
  FolderKanban,
  Globe,
  Layers,
  Radar,
  Rocket,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"

// ─── Broken cycle steps ───────────────────────────────────────────────────────
const brokenSteps = [
  {
    n: "01",
    label: "Descobre um edital por acaso",
    detail: "WhatsApp, e-mail, notícia — sem sistema",
    icon: Globe,
    color: "text-red-500",
    bg: "bg-red-50 border-red-200",
  },
  {
    n: "02",
    label: "Corre contra o prazo",
    detail: "Dias ou horas para mobilizar a equipe",
    icon: Clock,
    color: "text-orange-500",
    bg: "bg-orange-50 border-orange-200",
  },
  {
    n: "03",
    label: "Verifica documentos manualmente",
    detail: "Planilhas, e-mails, ligações para cada setor",
    icon: FileSearch,
    color: "text-amber-500",
    bg: "bg-amber-50 border-amber-200",
  },
  {
    n: "04",
    label: "Monta projeto do zero",
    detail: "Sem histórico, sem templates, sem memória institucional",
    icon: Layers,
    color: "text-yellow-600",
    bg: "bg-yellow-50 border-yellow-200",
  },
  {
    n: "05",
    label: "Executa sem controle contínuo",
    detail: "Informações dispersas, marcos perdidos",
    icon: Settings,
    color: "text-orange-600",
    bg: "bg-orange-50 border-orange-200",
  },
  {
    n: "06",
    label: "Sofre na prestação de contas",
    detail: "Documentação incompleta, risco de devolução",
    icon: AlertCircle,
    color: "text-red-600",
    bg: "bg-red-50 border-red-200",
  },
]

// ─── Platform pillars ─────────────────────────────────────────────────────────
const pillars = [
  {
    icon: Radar,
    title: "Radar Inteligente",
    description:
      "Monitoramento contínuo de portais de transferências governamentais via automações e RPA. Cada oportunidade é pontuada automaticamente pelo aderência ao perfil da entidade — sem busca manual.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    accent: "bg-blue-600",
  },
  {
    icon: FolderKanban,
    title: "CRM de Captação",
    description:
      "Pipeline visual com todas as etapas do processo — da identificação à aprovação. Um único painel para acompanhar dezenas de projetos em múltiplos municípios simultaneamente.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    accent: "bg-indigo-600",
  },
  {
    icon: ShieldCheck,
    title: "Prestação de Contas",
    description:
      "Checklist estruturado de execução e accountability integrado ao fluxo do projeto. Reduz o risco de inadimplência e prepara a prefeitura para novos ciclos de captação.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    accent: "bg-emerald-600",
  },
]

// ─── Automation layers ────────────────────────────────────────────────────────
const automationLayers = [
  {
    icon: Bot,
    label: "RPA",
    detail: "Robôs que coletam editais nos portais governamentais",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: Cpu,
    label: "Inteligência Artificial",
    detail: "Análise de aderência, pontuação e alertas automáticos",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: Zap,
    label: "Automações",
    detail: "Notificações, prazos, atualizações de status em tempo real",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Sparkles,
    label: "Equipe Especializada",
    detail: "Pequeno time qualificado gerenciando múltiplos municípios",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
]

// ─── Municipality nodes ───────────────────────────────────────────────────────
const municipalities = [
  { label: "Novo Horizonte", sub: "58k hab.", angle: "top" },
  { label: "São Paulo do Potengi", sub: "21k hab.", angle: "right" },
  { label: "Itaberá", sub: "17k hab.", angle: "bottom-right" },
  { label: "Monte Mor", sub: "56k hab.", angle: "bottom-left" },
  { label: "Pedra Bela", sub: "11k hab.", angle: "left" },
]

// ─── Results ──────────────────────────────────────────────────────────────────
const results = [
  { value: "10×", label: "mais municípios atendidos por um único time" },
  { value: "−70%", label: "redução no esforço de mapeamento manual" },
  { value: "+R$3M", label: "potencial captado por município/ano (estimativa)" },
  { value: "0", label: "editais relevantes perdidos por falta de monitoramento" },
]

export default function ComoFuncionaPage() {
  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      {/* ── Hero ── */}
      <div
        className="relative overflow-hidden rounded-3xl p-8 md:p-10"
        style={{
          background:
            "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)",
        }}
      >
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1.5 mb-4">
            <Rocket className="h-3.5 w-3.5 text-indigo-300" />
            <span className="text-xs font-semibold text-indigo-200">
              Modelo de Operação
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
            Um motor de geração de receita
            <br />
            <span className="text-indigo-300">para o setor público</span>
          </h1>
          <p className="text-indigo-200 text-base max-w-xl leading-relaxed">
            Uma equipe pequena e qualificada, amplificada por RPA, automações e
            inteligência artificial, gerencia a captação de recursos de
            múltiplos municípios a partir de uma única plataforma.
          </p>
        </div>

        {/* Decorative circles */}
        <div
          className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #818cf8, transparent)" }}
        />
        <div
          className="absolute -bottom-10 right-20 w-40 h-40 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #a5b4fc, transparent)" }}
        />
      </div>

      {/* ── Problem: The Broken Cycle ── */}
      <section>
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-3 py-1 mb-3">
            <AlertCircle className="h-3.5 w-3.5 text-red-500" />
            <span className="text-xs font-semibold text-red-600">O Problema</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900">O ciclo atual é reativo e custoso</h2>
          <p className="text-sm text-gray-500 mt-1 max-w-xl">
            Sem um sistema, cada novo edital dispara o mesmo processo manual,
            lento e dependente de pessoas-chave.
          </p>
        </div>

        {/* Broken loop grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {brokenSteps.map((step, idx) => {
            const Icon = step.icon
            const isLast = idx === brokenSteps.length - 1
            return (
              <div
                key={step.n}
                className={`relative rounded-2xl border p-4 ${step.bg} ${
                  isLast ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white/70 flex items-center justify-center flex-shrink-0">
                    <Icon className={`h-4 w-4 ${step.color}`} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400">{step.n}</span>
                    <p className="text-sm font-semibold text-gray-900 leading-snug">
                      {step.label}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{step.detail}</p>
                  </div>
                </div>
                {idx < brokenSteps.length - 1 && (
                  <ChevronRight className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 hidden lg:block" />
                )}
              </div>
            )
          })}
        </div>

        {/* Costly alternatives */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                <Users className="h-4 w-4 text-gray-600" />
              </div>
              <p className="font-semibold text-gray-900 text-sm">
                Contratar equipe qualificada
              </p>
            </div>
            <ul className="space-y-1.5">
              <li className="flex items-start gap-2 text-xs text-gray-600">
                <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                Profissionais escassos no mercado
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-600">
                <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                Custo incompatível com municípios pequenos
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-600">
                <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                Dependência de pessoa-chave — risco de ruptura
              </li>
            </ul>
            <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-3 py-2">
              <p className="text-xs font-bold text-red-700">
                R$ 8.000 – 20.000/mês · somente 1 município atendido
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-gray-600" />
              </div>
              <p className="font-semibold text-gray-900 text-sm">
                Escritórios de projetos
              </p>
            </div>
            <ul className="space-y-1.5">
              <li className="flex items-start gap-2 text-xs text-gray-600">
                <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                Qualidade muito variável entre fornecedores
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-600">
                <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                Sem visibilidade do processo para o município
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-600">
                <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                Custo por projeto — sem continuidade estratégica
              </li>
            </ul>
            <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-3 py-2">
              <p className="text-xs font-bold text-red-700">
                5–15% do valor captado · entrega reativa, sem pipeline
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Solution: Hub-and-spoke ── */}
      <section>
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 mb-3">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-700">A Solução</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900">
            Um time, múltiplos municípios
          </h2>
          <p className="text-sm text-gray-500 mt-1 max-w-xl">
            A MoreMoney funciona como o sistema operacional de uma pequena
            equipe especializada que atende dezenas de prefeituras
            simultaneamente — com RPA, automações e IA fazendo o trabalho pesado.
          </p>
        </div>

        {/* Hub visual */}
        <div
          className="rounded-3xl border border-indigo-100 p-8 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #eef2ff 0%, #f0fdf4 100%)" }}
        >
          {/* Municipality nodes + center */}
          <div className="flex flex-col items-center gap-6">
            {/* Top row municipalities */}
            <div className="flex justify-center gap-4 flex-wrap">
              {municipalities.slice(0, 3).map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-indigo-200 shadow-sm flex flex-col items-center justify-center">
                    <Building2 className="h-5 w-5 text-indigo-500" />
                    <span className="text-xs text-indigo-400 mt-0.5">{m.sub}</span>
                  </div>
                  <p className="text-xs font-medium text-gray-700 text-center max-w-20 leading-tight">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Arrows pointing down */}
            <div className="flex justify-center gap-16">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col items-center gap-0.5">
                  <div className="w-0.5 h-6 bg-indigo-300" />
                  <ChevronRight className="h-3.5 w-3.5 text-indigo-400 rotate-90" />
                </div>
              ))}
            </div>

            {/* Center platform */}
            <div
              className="relative w-full max-w-sm rounded-3xl border-2 border-indigo-300 p-5 text-center shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #312e81 0%, #4338ca 100%)",
              }}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="h-5 w-5 text-indigo-300" />
                <span className="text-lg font-bold text-white">MoreMoney</span>
              </div>
              <p className="text-xs text-indigo-300">
                Plataforma · Equipe · Automações
              </p>

              {/* Automation pills */}
              <div className="flex justify-center gap-2 mt-3 flex-wrap">
                {automationLayers.map((a) => {
                  const AIcon = a.icon
                  return (
                    <div
                      key={a.label}
                      className="flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-2.5 py-1"
                    >
                      <AIcon className="h-3 w-3 text-indigo-300" />
                      <span className="text-xs text-white font-medium">
                        {a.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Arrows pointing down */}
            <div className="flex justify-center gap-16">
              {[0, 1].map((i) => (
                <div key={i} className="flex flex-col items-center gap-0.5">
                  <ChevronRight className="h-3.5 w-3.5 text-indigo-400 -rotate-90" />
                  <div className="w-0.5 h-6 bg-indigo-300" />
                </div>
              ))}
            </div>

            {/* Bottom row municipalities */}
            <div className="flex justify-center gap-4 flex-wrap">
              {municipalities.slice(3).map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-indigo-200 shadow-sm flex flex-col items-center justify-center">
                    <Building2 className="h-5 w-5 text-indigo-500" />
                    <span className="text-xs text-indigo-400 mt-0.5">{m.sub}</span>
                  </div>
                  <p className="text-xs font-medium text-gray-700 text-center max-w-20 leading-tight">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Caption */}
          <p className="text-center text-xs text-gray-500 mt-6">
            Na versão completa, integrações são feitas via RPA e scraping
            automatizado nos portais de transferências governamentais.
          </p>
        </div>

        {/* Automation layers detail */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-5">
          {automationLayers.map((a) => {
            const AIcon = a.icon
            return (
              <div
                key={a.label}
                className={`rounded-2xl border p-4 ${a.bg} ${
                  a.color.replace("text-", "border-").replace("600", "200")
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl bg-white flex items-center justify-center mb-3`}
                >
                  <AIcon className={`h-4.5 w-4.5 ${a.color}`} style={{ width: "18px", height: "18px" }} />
                </div>
                <p className={`text-sm font-bold ${a.color} mb-0.5`}>
                  {a.label}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {a.detail}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Results / Impact ── */}
      <section>
        <div className="mb-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 mb-3">
            <TrendingUp className="h-3.5 w-3.5 text-indigo-600" />
            <span className="text-xs font-semibold text-indigo-700">
              Resultado
            </span>
          </div>
          <h2 className="text-xl font-bold text-gray-900">
            Impacto estimado do modelo
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Com uma equipe de 3–5 pessoas especializadas operando a plataforma.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((r) => (
            <div
              key={r.label}
              className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm"
            >
              <p className="text-3xl font-black text-indigo-700 mb-1">
                {r.value}
              </p>
              <p className="text-xs text-gray-500 leading-relaxed">{r.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Three pillars ── */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-gray-900">
            Os três pilares da plataforma
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Cada pilar resolve uma etapa do ciclo que hoje é manual e reativo.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const PIcon = pillar.icon
            return (
              <div
                key={pillar.title}
                className={`rounded-2xl border ${pillar.border} ${pillar.bg} p-5`}
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm">
                  <PIcon className={`h-5 w-5 ${pillar.color}`} />
                </div>
                <h3 className={`font-bold text-sm mb-2 ${pillar.color}`}>
                  {pillar.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Before / After ── */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">
          Antes e depois
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {/* Before */}
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
            <p className="text-sm font-bold text-red-700 mb-3 flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Sem MoreMoney
            </p>
            <ul className="space-y-2">
              {[
                "Editais descobertos por acidente",
                "Prazo perdido frequentemente",
                "Documentação verificada na correria",
                "Projetos montados do zero a cada vez",
                "Execução sem visibilidade central",
                "Prestação de contas problemática",
                "Depende de 1 ou 2 pessoas-chave",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-red-800">
                  <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-sm font-bold text-emerald-700 mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Com MoreMoney
            </p>
            <ul className="space-y-2">
              {[
                "Monitoramento contínuo e automático",
                "Alertas de prazo com antecedência",
                "Diagnóstico de prontidão em tempo real",
                "Templates e histórico acumulado",
                "Pipeline Kanban com visibilidade total",
                "Checklist de prestação integrado",
                "Processo institucionalizado, não dependente de pessoas",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="rounded-3xl border border-indigo-100 p-8 text-center"
        style={{ background: "linear-gradient(135deg, #eef2ff, #f0f9ff)" }}
      >
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center mx-auto mb-4">
          <Rocket className="h-6 w-6 text-indigo-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Pronto para explorar a plataforma?
        </h3>
        <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
          Veja as oportunidades rankeadas por aderência ao perfil e inicie seu
          primeiro projeto em minutos.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/radar"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
          >
            <Radar className="h-4 w-4" />
            Acessar o Radar
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Ver Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
