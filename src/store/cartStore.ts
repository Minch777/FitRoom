import { create } from 'zustand';
import { CartItem, Product, Size, ProductColor } from '../types/domain';

interface CartState {
  items: CartItem[];

  addItem: (product: Product, size: Size, color: ProductColor) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (product, size, color) => set((state) => {
    const existing = state.items.find(
      i => i.product.id === product.id && i.selectedSize === size && i.selectedColor.id === color.id
    );
    if (existing) {
      return {
        items: state.items.map(i =>
          i === existing ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };
    }
    return { items: [...state.items, { product, selectedSize: size, selectedColor: color, quantity: 1 }] };
  }),

  removeItem: (productId) => set((s) => ({
    items: s.items.filter(i => i.product.id !== productId),
  })),

  updateQuantity: (productId, quantity) => set((s) => ({
    items: quantity <= 0
      ? s.items.filter(i => i.product.id !== productId)
      : s.items.map(i => i.product.id === productId ? { ...i, quantity } : i),
  })),

  clearCart: () => set({ items: [] }),

  getTotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

  getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
