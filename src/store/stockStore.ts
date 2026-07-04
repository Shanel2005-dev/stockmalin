import { create } from 'zustand';
import type { Product, StockMovement } from '../types';
import { mockProducts, mockMovements } from '../data/mock';

interface StockStore {
  products: Product[];
  movements: StockMovement[];
  updateStock: (productId: string, delta: number, type: StockMovement['type'], reason: string) => void;
  addProduct: (product: Product) => void;
}

export const useStockStore = create<StockStore>((set, get) => ({
  products: mockProducts,
  movements: mockMovements,

  updateStock: (productId, delta, type, reason) => {
    const mv: StockMovement = {
      id: `mv${Date.now()}`, productId,
      productName: get().products.find(p => p.id === productId)?.name || '',
      type, quantity: Math.abs(delta), reason,
      date: new Date().toLocaleString('fr-FR'), user: 'Admin',
    };
    set(state => ({
      products: state.products.map(p => p.id === productId ? { ...p, quantity: p.quantity + delta, lastUpdated: new Date().toLocaleDateString('fr-FR') } : p),
      movements: [mv, ...state.movements],
    }));
  },

  addProduct: (product) => set(state => ({ products: [...state.products, product] })),
}));
