import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'GENERAL' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  photoUrl?: string;
  status?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  error: string | null;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
  setError: (message: string) => void;
  clearError: () => void;
  setLoading: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      error: null,
      isLoading: false,
      login: (user) => set({ user, isAuthenticated: true, error: null, isLoading: false }),
      logout: () => set({ user: null, isAuthenticated: false, error: null, isLoading: false }),
      setError: (message) => set({ error: message, isLoading: false }),
      clearError: () => set({ error: null }),
      setLoading: (value) => set({ isLoading: value }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
