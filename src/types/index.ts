export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  barcode: string;
  quantity: number;
  minStock: number;
  buyPrice: number;
  sellPrice: number;
  supplier: string;
  location: string;
  lastUpdated: string;
  image?: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  date: string;
  user: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  categories: string[];
}
