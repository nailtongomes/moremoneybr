import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Sidebar } from "@/src/components/layout/Sidebar"
import { PrototypeBanner } from "@/src/components/layout/PrototypeBanner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MoreMoney - Plataforma de Captação de Recursos",
  description: "Protótipo para validação de conceito",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="flex h-screen flex-col">
          <PrototypeBanner />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto bg-background">
              <div className="container mx-auto p-6">
                {children}
              </div>
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
