"use client"

import type React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { ModalProvider } from "@/contexts/modal-context"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <ModalProvider>{children}</ModalProvider>
    </ThemeProvider>
  )
}
