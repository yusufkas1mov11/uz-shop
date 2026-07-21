import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Sevimlilar (wishlist) — localStorage'da saqlanadi
export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [], // to'liq product obyektlari

      toggle: (product) => {
        const exists = get().items.some((i) => i.id === product.id)
        if (exists) {
          set({ items: get().items.filter((i) => i.id !== product.id) })
        } else {
          set({ items: [...get().items, product] })
        }
      },

      isWished: (id) => get().items.some((i) => i.id === id),
      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
    }),
    { name: 'uzshop-wishlist' }
  )
)
