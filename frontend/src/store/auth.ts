import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CurrentUser {
  id: string;
  username: string;
  fullName: string;
  email?: string;
  position?: string;
  department?: string | null;
  role: { code: string; name: string; division: string };
  permissions: string[];
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: CurrentUser | null;
  setSession: (t: { accessToken: string; refreshToken: string; user: CurrentUser }) => void;
  setUser: (u: CurrentUser) => void;
  logout: () => void;
  can: (code: string) => boolean;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      setSession: ({ accessToken, refreshToken, user }) => set({ accessToken, refreshToken, user }),
      setUser: (user) => set({ user }),
      logout: () => set({ accessToken: null, refreshToken: null, user: null }),
      can: (code) => {
        const u = get().user;
        if (!u) return false;
        if (u.role.code === 'SUPER_ADMIN' || u.permissions.includes('*')) return true;
        return u.permissions.includes(code);
      },
    }),
    { name: 'kokita-auth' },
  ),
);
