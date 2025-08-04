
import { useEffect, useState, useMemo, useCallback, type ReactNode } from "react"
import type { ThemeType, ThemeConfig } from "../types"
import { ThemeContext } from "./ThemeContextObject"

const themes: Record<ThemeType, ThemeConfig> = {
  minimalist: {
    name: "minimalist",
    displayName: "Minimalist",
    colors: {
      primary: "#2563eb",
      secondary: "#64748b",
      background: "#ffffff",
      surface: "#f8fafc",
      text: "#1e293b",
      textSecondary: "#64748b",
      accent: "#3b82f6",
      border: "#e2e8f0",
    },
    fonts: {
      primary: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
      secondary: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
    },
    layout: "default",
  },
  dark: {
    name: "dark",
    displayName: "Dark Professional",
    colors: {
      primary: "#f59e0b",
      secondary: "#6b7280",
      background: "#111827",
      surface: "#1f2937",
      text: "#f9fafb",
      textSecondary: "#d1d5db",
      accent: "#fbbf24",
      border: "#374151",
    },
    fonts: {
      primary: "Georgia, 'Times New Roman', serif",
      secondary: "Georgia, 'Times New Roman', serif",
    },
    layout: "sidebar",
  },
  colorful: {
    name: "colorful",
    displayName: "Colorful Creative",
    colors: {
      primary: "#ec4899",
      secondary: "#8b5cf6",
      background: "#fef3c7",
      surface: "#ffffff",
      text: "#1f2937",
      textSecondary: "#6b7280",
      accent: "#10b981",
      border: "#fbbf24",
    },
    fonts: {
      primary: "cursive",
      secondary: "system-ui, -apple-system, sans-serif",
    },
    layout: "grid",
  },
}


interface ThemeProviderProps {
  readonly children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>("minimalist")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("app-theme") as ThemeType
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme)
    }
  }, [])

  const setTheme = useCallback((theme: ThemeType) => {
    setCurrentTheme(theme)
    localStorage.setItem("app-theme", theme)
  }, [])

  const themeConfig = themes[currentTheme]

  const contextValue = useMemo(
    () => ({ currentTheme, themeConfig, setTheme, themes }),
    [currentTheme, themeConfig, setTheme]
  )

  if (!mounted) {
    return <div>Loading...</div>
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      <div
        className="min-h-screen transition-all duration-500 ease-in-out"
        style={{
          backgroundColor: themeConfig.colors.background,
          color: themeConfig.colors.text,
          fontFamily: themeConfig.fonts.primary,
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  )
}


