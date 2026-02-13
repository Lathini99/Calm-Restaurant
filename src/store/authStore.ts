import { User } from '@/types';
import { create } from 'zustand';
import { createJSONStorage, persist, PersistOptions } from 'zustand/middleware';


interface AuthStore {
  isAuthenticated: boolean;
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

// Define the type for the persist options
type MyPersist = (
  config: (set: any, get: any, api: any) => AuthStore,
  options: PersistOptions<AuthStore>
) => (set: any, get: any, api: any) => AuthStore;

export const useAuthStore = create<AuthStore>(
  (persist as MyPersist)(
    (set) => ({
      isAuthenticated: false,
      user: null,
      setUser: (user) => {
        set({ isAuthenticated: true, user });
      },
      logout: () => {
        set({ isAuthenticated: false, user: null });
      },
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => {
        try {
          localStorage.setItem('test', 'test');
          localStorage.removeItem('test');
          return localStorage;
        } catch (error) {
          return sessionStorage;
        }
      }),
    }
  )
);
