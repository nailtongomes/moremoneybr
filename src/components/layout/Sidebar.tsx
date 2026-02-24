"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Radar,
  FolderKanban,
  RotateCcw,
  TrendingUp,
  MapPin,
  Users,
  Lightbulb,
} from "lucide-react"
import { cn } from "@/src/lib/utils"

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    description: "Visão geral",
  },
  {
    name: "Radar de Oportunidades",
    href: "/radar",
    icon: Radar,
    description: "Descoberta e pontuação",
  },
  {
    name: "Meus Projetos",
    href: "/projects",
    icon: FolderKanban,
    description: "Pipeline Kanban",
  },
  {
    name: "Como Funciona",
    href: "/como-funciona",
    icon: Lightbulb,
    description: "Modelo de operação",
  },
]

export function Sidebar() {
  const pathname = usePathname()

  const handleResetDemo = () => {
    if (
      confirm(
        "Tem certeza que deseja resetar a demo? Todos os dados criados durante a sessão serão perdidos."
      )
    ) {
      const keys = Object.keys(localStorage)
      keys.forEach((key) => {
        if (key.startsWith("mm_")) {
          localStorage.removeItem(key)
        }
      })
      window.location.reload()
    }
  }

  return (
    <div
      className="flex h-full w-64 flex-col"
      style={{
        background: "linear-gradient(180deg, #1e1b4b 0%, #312e81 40%, #1e1b4b 100%)",
      }}
    >
      {/* Brand */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, #818cf8, #6366f1)",
              boxShadow: "0 4px 12px rgba(99,102,241,0.5)",
            }}
          >
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">
              MoreMoney
            </h1>
            <p className="text-xs text-indigo-300 leading-none">
              Captação Inteligente
            </p>
          </div>
        </div>
      </div>

      {/* Entity Info Card */}
      <div className="mx-3 mt-4 rounded-xl p-3 border border-white/10" style={{ background: "rgba(255,255,255,0.07)" }}>
        <div className="flex items-start gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Users className="h-4 w-4 text-indigo-300" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-indigo-400 font-medium uppercase tracking-wide">
              Entidade
            </p>
            <p className="text-sm font-semibold text-white leading-tight truncate">
              Pref. Novo Horizonte
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="h-3 w-3 text-indigo-400" />
              <p className="text-xs text-indigo-300">SP · 58.000 hab.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 mt-4 space-y-1" aria-label="Navegação principal">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href))

          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-white text-indigo-900 shadow-lg"
                  : "text-indigo-200 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 flex-shrink-0",
                  isActive ? "text-indigo-600" : "text-indigo-300"
                )}
              />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Reset */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={handleResetDemo}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-indigo-300 hover:text-white hover:bg-white/10 transition-all duration-150"
          aria-label="Resetar dados da demonstração"
        >
          <RotateCcw className="h-4 w-4" />
          Resetar Demo
        </button>
      </div>
    </div>
  )
}
