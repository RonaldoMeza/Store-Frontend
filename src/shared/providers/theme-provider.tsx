"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { usePathname, useRouter } from "next/navigation"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { authService } from "@/auth/authService"
import { useAuthStore } from "@/auth/authStore"
import FullScreenLoader from "@/shared/ui/FullScreenLoader"
import { TooltipProvider } from "@/shared/ui/tooltip"

function AuthListener() {
  const router = useRouter()
  const pathname = usePathname()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const user = useAuthStore((state) => state.user)
  const setError = useAuthStore((state) => state.setError)
  const clearError = useAuthStore((state) => state.clearError)
  const setLoading = useAuthStore((state) => state.setLoading)
  const isHandlingRef = React.useRef(false)
  const didCheckRedirectRef = React.useRef(false)

  React.useEffect(() => {
    if (!didCheckRedirectRef.current) {
      didCheckRedirectRef.current = true
      authService.checkRedirectResult()
        .then((result) => {
          if (result && (pathname === "/login" || pathname === "/register")) {
            setLoading(true)
            router.replace("/")
          }
        })
        .catch((error) => {
          setError(authService.formatAuthError(error))
        })
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setLoading(false)
        return
      }
      if (isHandlingRef.current) return
      if (isAuthenticated && user?.email === firebaseUser.email) return
      isHandlingRef.current = true
      try {
        await authService.syncWithBackend(firebaseUser)
        clearError()
        if (pathname === "/login" || pathname === "/register") {
          setLoading(true)
          router.replace("/")
        }
      } catch (error) {
        setError(authService.formatBackendError(error))
      } finally {
        isHandlingRef.current = false
      }
    })

    return () => unsubscribe()
  }, [clearError, isAuthenticated, pathname, router, setError, setLoading, user?.email])

  return null
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const isLoading = useAuthStore((state) => state.isLoading)

  return (
    <NextThemesProvider {...props}>
      <TooltipProvider>
        <AuthListener />
        {isLoading && <FullScreenLoader />}
        {children}
      </TooltipProvider>
    </NextThemesProvider>
  )
}
