import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isAuthReady: false,

  setAuth: (user, token) => set({ user, token, isAuthenticated: true, isAuthReady: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false, isAuthReady: true })
}));

export default useAuthStore;