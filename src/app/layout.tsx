import type { Metadata } from "next"
import { Archivo, JetBrains_Mono } from "next/font/google"

import "./globals.css"
import { AppSidebar } from "@/components/AppSidebar/AppSidebar"
import { Toaster } from "@/components/ui/toaster"

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
})
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Loja TOP",
  description: "Loja TOP",
  icons: {
    icon: "/logo-s.svg",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${mono.variable}`}>
      <body className="min-h-dvh lg:pl-64">
        <AppSidebar />
        <div className="min-h-dvh">{children}</div>
        <Toaster />
      </body>
    </html>
  )
}
