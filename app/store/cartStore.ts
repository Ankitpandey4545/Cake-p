import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product, Weight, Flavour, CakeType } from "@/app/types";

interface CartStore {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, weight: Weight, flavour: Flavour, cakeType: CakeType, quantity: number, price: number, message?: string) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isCartOpen: false,
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),

      addItem: (product, weight, flavour, cakeType, quantity, price, message) => {
        // Ek unique key banate hain product + options ke combination se
        const key = `${product.id}-${weight}-${flavour}-${cakeType}-${message || ""}`;
        
        set((state) => {
          const existingItem = state.items.find((item) => item.key === key);
          
          if (existingItem) {
            // Agar item pehle se hai, toh quantity badha do
            return {
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
              isCartOpen: true, // Add karte hi cart drawer khul jaye
            };
          }
          
          // Naya item add karo
          return {
            items: [
              ...state.items,
              {
                key,
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.images[0],
                price,
                weight,
                flavour,
                cakeType,
                message,
                quantity,
              },
            ],
            isCartOpen: true,
          };
        });
      },

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        })),

      updateQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cake-palace-cart", // LocalStorage mein is naam se save hoga
    }
  )
);