"use client"

import type React from "react"
import { Provider } from "react-redux"
import { store } from "@/store/store"
import { AuthProvider } from "@/contexts/AuthContext" // Import AuthProvider
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthProvider> {/* Add AuthProvider here */}
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </AuthProvider>
    </Provider>
  )
}