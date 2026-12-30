import { create } from 'zustand';
import type { UserProfile } from '@/types';
import { loadUser, saveUser, clearUser } from '@/services/request';

interface AuthState {
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: loadUser(),
  setUser: (user) => {
    saveUser(user);
    set({ user });
  },
  clear: () => {
    clearUser();
    set({ user: null });
  },
}));
