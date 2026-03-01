"use client"

import { useCallback } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const handleToggle = useCallback(() => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark"
    setTheme(nextTheme)
  }, [resolvedTheme, setTheme])

  return (
    <div
      className={cn(
        "flex w-16 h-8 p-1 rounded-full cursor-pointer transition-all duration-300 border-solid border-2 border-zinc-200 dark:border-gray-600 bg-white hover:border-yellow-500 dark:hover:border-store-primary dark:bg-zinc-950",
        className
      )}
      suppressHydrationWarning
      onClick={handleToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleToggle();
        }
      }}
    >
      <div className="flex justify-between items-center w-full">
        <div
          className={cn(
            "flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300 transform translate-x-8 bg-yellow-500 dark:translate-x-0 dark:bg-store-primary"
          )}
        >
          <Moon className="hidden w-4 h-4 text-white dark:block" strokeWidth={1.5} />
          <Sun className="block w-4 h-4 text-white dark:hidden" strokeWidth={1.5} />
        </div>
        <div
          className={cn(
            "flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300 transform -translate-x-8 dark:translate-x-0"
          )}
        >
          <Sun className="hidden w-4 h-4 text-gray-500 dark:block" strokeWidth={1.5} />
          <Moon className="block w-4 h-4 text-black dark:hidden" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  )
}
