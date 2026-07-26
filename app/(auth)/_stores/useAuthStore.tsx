import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string | null;
  email: string;
  roles: string[];
  avatarUrl: string | null;
  isDisabled: boolean
  // ... otros campos
}

interface AuthState {
  accessToken: string | null;
  user: User | null;
  isAuth: boolean;
  setAccessToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  // Opcional: usar persist si quieres guardar user básico en localStorage para UX
  // pero el token NO lo guardes en localStorage por seguridad.
  (set) => ({
    accessToken: null,
    user: null,
    isAuth: false,
    setAccessToken: (token) => set({ accessToken: token, isAuth: !!token }),
    setUser: (user) => set({ user }),
    logout: () => set({ accessToken: null, user: null, isAuth: false }),
  })
);