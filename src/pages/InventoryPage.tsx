import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, QrCode, AlertTriangle } from 'lucide-react';
import { useStockStore } from '../store/stockStore';
import { categories } from '../data/mock';

export default function InventoryPage() {
  const { products } = useStockStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tous');
  const [showLowOnly, setShowLowOnly] = useState(false);

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()) || p.barcode.includes(search);
    const matchCat = category === 'Tous' || p.category === category;
    const matchLow = !showLowOnly || p.quantity <= p.minStock;
    return matchSearch && matchCat && matchLow;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Inventaire</h1>

        <div className="bg-white rounded-2xl shadow-sm p-5 mb-5">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, SKU, code-barres..."
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:border-blue-400 text-sm" />
            </div>
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 bg-white text-gray-700">
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" checked={showLowOnly} onChange={e => setShowLowOnly(e.target.checked)} className="rounded" />
              Stock bas seulement
            </label>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['SKU', 'Produit', 'Catégorie', 'Emplacement', 'Quantité', 'Prix vente', 'Statut', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(product => {
                const isLow = product.quantity <= product.minStock;
                return (
                  <tr key={product.id} className={`hover:bg-gray-50 transition-colors ${isLow ? 'bg-orange-50/30' : ''}`}>
                    <td className="px-4 py-3 font-mono text-xs text-gray-500">{product.sku}</td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-gray-800">{product.name}</p>
                        <p className="text-xs text-gray-400 font-mono">{product.barcode}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{product.category}</td>
                    <td className="px-4 py-3 text-gray-500">{product.location}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <span className={`font-bold ${isLow ? 'text-orange-600' : 'text-gray-800'}`}>{product.quantity}</span>
                        {isLow && <AlertTriangle size={14} className="text-orange-500" />}
                      </div>
                      <p className="text-xs text-gray-400">Min: {product.minStock}</p>
                    </td>
                    <td className="px-4 py-3 font-bold text-gray-800">{product.sellPrice.toLocaleString()} F</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-medium" style={isLow ? { backgroundColor: '#fff7ed', color: '#ea580c' } : { backgroundColor: '#dcfce7', color: '#166534' }}>
                        {isLow ? '⚠ Bas' : '✓ OK'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link to={`/product/${product.id}`} className="text-xs text-blue-600 hover:underline">Détails</Link>
                        <button className="text-xs text-gray-400 hover:text-gray-600">
                          <QrCode size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-4 py-3 border-t border-gray-100 text-xs text-gray-400">
            {filtered.length} produit{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
          </div>
        </div>
      </div>
    </div>
  );
}
