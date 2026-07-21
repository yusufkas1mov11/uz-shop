import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Mock autentifikatsiya. Haqiqiy loyihada JWT/token ishlatiladi —
// bu yerda soddalik uchun user obyekti localStorage'da saqlanadi.
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null, // { id, name, email }

      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: 'uzshop-auth' }
  )
)
