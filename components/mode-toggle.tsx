"use client"

import { usePortfolioMotion } from "./motion-preferences"
import { useTheme } from "next-themes"
import { Moon, Sun, Monitor } from "lucide-react"
import { track } from "@vercel/analytics"

export function DeviceTheme() {
  const { ready } = usePortfolioMotion()
  const { theme, setTheme, resolvedTheme } = useTheme()
  return (
    <button
      className="flex items-center gap-2 min-h-11 text-sm aria-pressed:underline underline-offset-4"
      aria-pressed={ready && theme === "system"}
      onClick={() => setTheme(theme === "system" ? resolvedTheme ?? "light" : "system")}
    >
      <Monitor size={18} aria-hidden="true" />
      Match device theme
    </button>
  )
}

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  function toggleTheme() {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    setTheme(next)
    track("theme_change", { from: resolvedTheme ?? "light", to: next })
  }

  return (
    <button
      className="theme-switch"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      <Moon className="dark:hidden" size={19} />
      <Sun className="hidden dark:block" size={19} />
    </button>
  )
}
