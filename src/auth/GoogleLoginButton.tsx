"use client";

import { Button } from "@/shared/ui/button";
import { authService } from "./authService";
import { useAuthStore } from "./authStore";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function GoogleLoginButton() {
  const authError = useAuthStore((state) => state.error);
  const setAuthError = useAuthStore((state) => state.setError);
  const clearError = useAuthStore((state) => state.clearError);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setLoadingGlobal = useAuthStore((state) => state.setLoading);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authError || isAuthenticated) {
      setLoading(false);
    }
  }, [authError, isAuthenticated]);

  const handleGoogleLogin = async () => {
    try {
      clearError();
      setLoading(true);
      setLoadingGlobal(true);
      await authService.loginWithGoogle();
    } catch (err) {
      setAuthError(authService.formatAuthError(err));
      toast.error(authService.formatAuthError(err));
    } finally {
      setLoading(false);
      setLoadingGlobal(false);
    }
  };

  return (
    <div className="w-full">
      <Button
        type="button"
        variant="outline"
        className="w-full btn-pill active:scale-95"
        onClick={handleGoogleLogin}
        disabled={loading}
      >
        {loading ? (
          <span className="animate-pulse">Redirecting...</span>
        ) : (
          <>
            <svg
              className="mr-2 h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                fill="#FFC107"
                d="M43.611 20.083H42V20H24v8h11.303C33.659 32.657 29.24 36 24 36c-6.627 
                0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 
                1.154 7.953 3.047l5.657-5.657C33.64 
                6.053 29.066 4 24 4 12.955 4 4 12.955 
                4 24s8.955 20 20 20 20-8.955 
                20-20c0-1.341-.138-2.65-.389-3.917z"
              />
              <path
                fill="#FF3D00"
                d="M6.306 14.691l6.571 4.819C14.655 
                16.108 19.001 12 24 12c3.059 0 
                5.842 1.154 7.953 3.047l5.657-5.657C33.64 
                6.053 29.066 4 24 4c-7.732 0-14.41 
                4.388-17.694 10.691z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.166 0 9.86-1.977 
                13.409-5.193l-6.19-5.238C29.211 
                35.091 26.715 36 24 36c-5.221 
                0-9.618-3.357-11.283-8.029l-6.522 
                5.025C9.455 39.556 16.227 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.611 20.083H42V20H24v8h11.303c-1.011 
                2.857-3.008 5.257-5.094 
                6.571l6.19 5.238C39.999 36.199 44 
                30.603 44 24c0-1.341-.138-2.65-.389-3.917z"
              />
            </svg>
            Google
          </>
        )}
      </Button>
    </div>
  );
}
