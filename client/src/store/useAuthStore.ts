import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  loginModalOpen: boolean;
  signupModalOpen: boolean;
  setUser: (user: User, token: string) => void;
  logout: () => void;
  openLogin: () => void;
  closeLogin: () => void;
  openSignup: () => void;
  closeSignup: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      loginModalOpen: false,
      signupModalOpen: false,
      setUser: (user, token) => set({ user, token, loginModalOpen: false, signupModalOpen: false }),
      logout: () => set({ user: null, token: null }),
      openLogin: () => set({ loginModalOpen: true, signupModalOpen: false }),
      closeLogin: () => set({ loginModalOpen: false }),
      openSignup: () => set({ signupModalOpen: true, loginModalOpen: false }),
      closeSignup: () => set({ signupModalOpen: false }),
    }),
    { name: 'vs-auth', partialize: (s) => ({ user: s.user, token: s.token }) }
  )
);
