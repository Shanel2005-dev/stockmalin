import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, QrCode, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { useStockStore } from '../store/stockStore';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, movements, updateStock } = useStockStore();
  const product = products.find(p => p.id === id);
  const [adjustQty, setAdjustQty] = useState(1);
  const [adjustReason, setAdjustReason] = useState('');
  const productMvts = movements.filter(m => m.productId === id).slice(0, 5);

  if (!product) return <div className="text-center py-20 text-gray-400">Produit introuvable</div>;

  const margin = ((product.sellPrice - product.buyPrice) / product.buyPrice * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm">
          <ArrowLeft size={16} />Retour
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-400 font-mono mb-1">{product.sku}</p>
                  <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
                  <p className="text-gray-500 text-sm mt-1">{product.category} · {product.location}</p>
                </div>
                <div className="bg-gray-100 rounded-xl p-3">
                  <QrCode size={40} className="text-gray-600" />
                  <p className="text-xs text-center text-gray-400 mt-1 font-mono">{product.barcode.slice(-6)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Stock actuel', value: product.quantity, sub: `Min: ${product.minStock}`, color: product.quantity <= product.minStock ? '#F97316' : '#10B981' },
                  { label: 'Prix achat', value: `${product.buyPrice.toLocaleString()} F`, sub: 'HT', color: '#2563EB' },
                  { label: 'Prix vente', value: `${product.sellPrice.toLocaleString()} F`, sub: 'TTC', color: '#2563EB' },
                  { label: 'Marge', value: `${margin}%`, sub: `${(product.sellPrice - product.buyPrice).toLocaleString()} F`, color: '#10B981' },
                ].map(kpi => (
                  <div key={kpi.label} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400">{kpi.label}</p>
                    <p className="font-bold text-lg" style={{ color: kpi.color }}>{kpi.value}</p>
                    <p className="text-xs text-gray-400">{kpi.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Adjust stock */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="font-bold text-gray-800 mb-4">Ajuster le stock</h2>
              <div className="flex items-center gap-3 mb-3">
                <button onClick={() => setAdjustQty(Math.max(1, adjustQty - 1))} className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                  <Minus size={16} />
                </button>
                <input type="number" value={adjustQty} onChange={e => setAdjustQty(Math.max(1, +e.target.value))} className="w-20 text-center border border-gray-200 rounded-xl px-3 py-2 font-bold text-lg outline-none" />
                <button onClick={() => setAdjustQty(adjustQty + 1)} className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                  <Plus size={16} />
                </button>
                <input value={adjustReason} onChange={e => setAdjustReason(e.target.value)} placeholder="Raison (requis)..."
                  className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-400" />
              </div>
              <div className="flex gap-3">
                <button disabled={!adjustReason} onClick={() => { updateStock(product.id, adjustQty, 'in', adjustReason); setAdjustReason(''); }}
                  className="flex-1 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-40" style={{ backgroundColor: '#10B981', color: 'white' }}>
                  + Entrée stock
                </button>
                <button disabled={!adjustReason} onClick={() => { updateStock(product.id, -adjustQty, 'out', adjustReason); setAdjustReason(''); }}
                  className="flex-1 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-40" style={{ backgroundColor: '#EF4444', color: 'white' }}>
                  - Sortie stock
                </button>
              </div>
            </div>

            {/* Movements */}
            {productMvts.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-5">
                <h2 className="font-bold text-gray-800 mb-4">Historique des mouvements</h2>
                <div className="space-y-2">
                  {productMvts.map(mv => (
                    <div key={mv.id} className="flex items-center gap-3 text-sm p-2 hover:bg-gray-50 rounded-lg">
                      <span className="font-bold w-8 text-center" style={{ color: mv.type === 'in' ? '#10B981' : '#EF4444' }}>
                        {mv.type === 'in' ? '+' : '-'}{mv.quantity}
                      </span>
                      <div className="flex-1">
                        <p className="text-gray-600">{mv.reason}</p>
                        <p className="text-xs text-gray-400">{mv.date} · {mv.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 h-fit">
            <h2 className="font-bold text-gray-800 mb-4">Informations</h2>
            {[
              { label: 'Fournisseur', value: product.supplier },
              { label: 'Code-barres', value: product.barcode },
              { label: 'Emplacement', value: product.location },
              { label: 'Dernière MAJ', value: product.lastUpdated },
              { label: 'Valeur stock', value: `${(product.quantity * product.buyPrice).toLocaleString()} F` },
            ].map(info => (
              <div key={info.label} className="py-2 border-b border-gray-100 last:border-0">
                <p className="text-xs text-gray-400">{info.label}</p>
                <p className="font-medium text-gray-800 text-sm">{info.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
