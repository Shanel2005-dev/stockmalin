import type { Product, StockMovement, Supplier } from '../types';

export const mockProducts: Product[] = [
  { id: 'p1', sku: 'SMS-001', name: 'Riz Perfecta 25kg', category: 'Alimentation', barcode: '6291041500213', quantity: 120, minStock: 50, buyPrice: 12000, sellPrice: 15500, supplier: 'Sté Alimentaire BJ', location: 'Rayon A-1', lastUpdated: '2026-06-18', image: 'https://picsum.photos/seed/riz/100/100' },
  { id: 'p2', sku: 'SMS-002', name: 'Huile Dinor 5L', category: 'Alimentation', barcode: '6291041500220', quantity: 8, minStock: 20, buyPrice: 4500, sellPrice: 6000, supplier: 'Sté Alimentaire BJ', location: 'Rayon A-2', lastUpdated: '2026-06-17' },
  { id: 'p3', sku: 'SMS-003', name: 'Savon Candor x12', category: 'Hygiène', barcode: '6291041500237', quantity: 45, minStock: 30, buyPrice: 2200, sellPrice: 3000, supplier: 'Produits Hygiene SARL', location: 'Rayon B-1', lastUpdated: '2026-06-18' },
  { id: 'p4', sku: 'SMS-004', name: 'Sucre cristal 50kg', category: 'Alimentation', barcode: '6291041500244', quantity: 3, minStock: 15, buyPrice: 25000, sellPrice: 30000, supplier: 'Sté Alimentaire BJ', location: 'Rayon A-3', lastUpdated: '2026-06-16' },
  { id: 'p5', sku: 'SMS-005', name: 'Téléphone Tecno Camon 30', category: 'Électronique', barcode: '6291041500251', quantity: 22, minStock: 5, buyPrice: 85000, sellPrice: 105000, supplier: 'MobileTech BJ', location: 'Vitrine E-1', lastUpdated: '2026-06-18' },
  { id: 'p6', sku: 'SMS-006', name: 'Ventilateur Midea 16"', category: 'Électroménager', barcode: '6291041500268', quantity: 12, minStock: 5, buyPrice: 18000, sellPrice: 25000, supplier: 'ElectroShop BJ', location: 'Rayon E-2', lastUpdated: '2026-06-15' },
  { id: 'p7', sku: 'SMS-007', name: 'Ciment LaFarge 50kg', category: 'Construction', barcode: '6291041500275', quantity: 200, minStock: 100, buyPrice: 5500, sellPrice: 7000, supplier: 'MatConstruct BJ', location: 'Entrepôt C-1', lastUpdated: '2026-06-18' },
  { id: 'p8', sku: 'SMS-008', name: 'Stylos Bic x50', category: 'Bureau', barcode: '6291041500282', quantity: 15, minStock: 10, buyPrice: 1500, sellPrice: 2500, supplier: 'Fournitures Bureau BJ', location: 'Rayon B-3', lastUpdated: '2026-06-18' },
];

export const mockMovements: StockMovement[] = [
  { id: 'mv1', productId: 'p1', productName: 'Riz Perfecta 25kg', type: 'in', quantity: 50, reason: 'Réapprovisionnement commande #456', date: '2026-06-18 09:30', user: 'Koffi Admin' },
  { id: 'mv2', productId: 'p2', productName: 'Huile Dinor 5L', type: 'out', quantity: 12, reason: 'Vente client', date: '2026-06-18 11:15', user: 'Marie Caisse' },
  { id: 'mv3', productId: 'p4', productName: 'Sucre cristal 50kg', type: 'out', quantity: 2, reason: 'Vente gros', date: '2026-06-18 14:00', user: 'Koffi Admin' },
  { id: 'mv4', productId: 'p5', productName: 'Tecno Camon 30', type: 'in', quantity: 10, reason: 'Réception commande fournisseur', date: '2026-06-17 10:00', user: 'Marie Caisse' },
  { id: 'mv5', productId: 'p3', productName: 'Savon Candor x12', type: 'adjustment', quantity: -3, reason: 'Produits endommagés', date: '2026-06-17 16:30', user: 'Koffi Admin' },
];

export const mockSuppliers: Supplier[] = [
  { id: 'sup1', name: 'Sté Alimentaire BJ', contact: 'Ama Sohounde', phone: '97 00 11 22', email: 'contact@saobj.com', categories: ['Alimentation'] },
  { id: 'sup2', name: 'MobileTech BJ', contact: 'Brice Dossou', phone: '96 55 44 33', email: 'brice@mobiletech.bj', categories: ['Électronique'] },
  { id: 'sup3', name: 'ElectroShop BJ', contact: 'Fatou Kone', phone: '95 33 22 11', email: 'fatou@electroshop.bj', categories: ['Électroménager'] },
];

export const categories = ['Tous', 'Alimentation', 'Hygiène', 'Électronique', 'Électroménager', 'Construction', 'Bureau'];
