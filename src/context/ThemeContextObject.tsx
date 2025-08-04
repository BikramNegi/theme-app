import { createContext } from "react"
import type { ThemeType, ThemeConfig } from "../types"

interface ThemeContextType {
  currentTheme: ThemeType
  themeConfig: ThemeConfig
  setTheme: (theme: ThemeType) => void
  themes: Record<ThemeType, ThemeConfig>
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)