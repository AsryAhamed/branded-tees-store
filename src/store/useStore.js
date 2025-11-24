import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set) => ({
      // User State
      user: null,
      setUser: (user) => set({ user }),
      
      // Theme
      isDarkMode: true,
      toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      
      // Cart
      cart: [],
      addToCart: (product) => set((state) => ({
        cart: [...state.cart, { ...product, quantity: 1, id: Date.now() }]
      })),
      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter(item => item.id !== id)
      })),
      updateQuantity: (id, quantity) => set((state) => ({
        cart: state.cart.map(item => 
          item.id === id ? { ...item, quantity } : item
        )
      })),
      clearCart: () => set({ cart: [] }),
      
      // Wishlist
      wishlist: [],
      addToWishlist: (product) => set((state) => ({
        wishlist: [...state.wishlist, product]
      })),
      removeFromWishlist: (id) => set((state) => ({
        wishlist: state.wishlist.filter(item => item.id !== id)
      })),
      
      // Filters
      filters: {
        category: 'all',
        brand: 'all',
        size: 'all',
        priceRange: [0, 1000],
        sortBy: 'newest'
      },
      setFilter: (filterName, value) => set((state) => ({
        filters: { ...state.filters, [filterName]: value }
      })),
      resetFilters: () => set({
        filters: {
          category: 'all',
          brand: 'all',
          size: 'all',
          priceRange: [0, 1000],
          sortBy: 'newest'
        }
      }),
    }),
    {
      name: 'branded-tees-storage',
    }
  )
)