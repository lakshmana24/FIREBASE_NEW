"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const isDark = resolvedTheme === "dark"

  return (
    <div className="flex items-center justify-center gap-3">
      <span
        className={cn(
          "text-sm font-semibold",
          !isDark ? "text-slate-900 dark:text-slate-50" : "text-slate-400 dark:text-slate-500"
        )}
      >
        Light
      </span>
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className={cn(
          "relative inline-flex h-7 w-[52px] items-center rounded-full transition-colors",
          !isDark ? "bg-blue-500" : "bg-slate-700"
        )}
      >
        <span
          className={cn(
            "absolute left-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white transition-transform duration-300 ease-in-out",
            isDark ? "translate-x-[24px]" : "translate-x-0"
          )}
        >
          <span className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1 -translate-y-1/2 rounded-full bg-blue-500/50"></span>
          <span className="absolute top-1/2 left-1/2 h-0.5 w-0.5 translate-x-0.5 -translate-y-px rounded-full bg-blue-500/50"></span>
        </span>
        <span
          className={cn(
            "absolute right-[10px] h-0.5 w-0.5 rounded-full bg-slate-400 transition-opacity",
            isDark ? "opacity-100" : "opacity-0"
          )}
        ></span>
      </button>
      <span
        className={cn(
          "text-sm font-semibold",
          isDark ? "text-slate-900 dark:text-slate-50" : "text-slate-400 dark:text-slate-500"
        )}
      >
        Dark
      </span>
    </div>
  )
}
