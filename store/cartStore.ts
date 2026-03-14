import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
  stockQuantity?: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      
      addItem: (newItem) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.productId === newItem.productId);
          
          if (existingItem) {
            // Update quantity, up to max stock
            const updatedQuantity = Math.min(
              existingItem.quantity + (newItem.quantity || 1),
              existingItem.stockQuantity ?? 0
            );
            
            return {
              items: state.items.map((i) =>
                i.productId === newItem.productId ? { ...i, quantity: updatedQuantity } : i
              ),
            };
          }
          
          // Add new item
          return {
            items: [...state.items, { ...newItem, quantity: newItem.quantity || 1 }],
          };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((i) => {
            if (i.productId === productId) {
              // Ensure quantity is between 1 and max stock
              const validQuantity = Math.max(1, Math.min(quantity, i.stockQuantity ?? 0));
              return { ...i, quantity: validQuantity };
            }
            return i;
          }),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'luxe-cart-storage',
    }
  )
);
