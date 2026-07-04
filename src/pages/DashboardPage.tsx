import { Package, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { useStockStore } from '../store/stockStore';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { products, movements } = useStockStore();

  const totalValue = products.reduce((s, p) => s + p.quantity * p.buyPrice, 0);
  const lowStock = products.filter(p => p.quantity <= p.minStock);
  const totalProducts = products.length;
  const recentMovements = movements.slice(0, 5);

  const categoryBreakdown = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Tableau de bord</h1>
        <p className="text-gray-500 mb-8">Gestion de stock — Mise à jour temps réel</p>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Package, label: 'Total produits', value: totalProducts, color: '#2563EB', bg: '#dbeafe' },
            { icon: TrendingUp, label: 'Valeur stock', value: `${(totalValue / 1000).toFixed(0)}k F`, color: '#10B981', bg: '#dcfce7' },
            { icon: AlertTriangle, label: 'Stock bas', value: lowStock.length, color: '#F97316', bg: '#fff7ed' },
            { icon: TrendingDown, label: 'Mouvements', value: movements.length, color: '#7C3AED', bg: '#f5f3ff' },
          ].map(kpi => (
            <div key={kpi.label} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: kpi.bg }}>
                <kpi.icon size={20} style={{ color: kpi.color }} />
              </div>
              <p className="text-2xl font-bold text-gray-800">{kpi.value}</p>
              <p className="text-sm text-gray-400">{kpi.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Low stock alert */}
          {lowStock.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                  <AlertTriangle size={18} style={{ color: '#F97316' }} />Stock bas — Action requise
                </h2>
                <Link to="/inventory" className="text-sm text-blue-600 hover:underline">Voir tout →</Link>
              </div>
              <div className="space-y-3">
                {lowStock.map(p => (
                  <div key={p.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-xl">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{p.name}</p>
                      <p className="text-xs text-gray-400">{p.sku} · {p.supplier}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-orange-600">{p.quantity} u.</p>
                      <p className="text-xs text-gray-400">Min: {p.minStock}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent movements */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800">Derniers mouvements</h2>
              <Link to="/movements" className="text-sm text-blue-600 hover:underline">Voir tout →</Link>
            </div>
            <div className="space-y-3">
              {recentMovements.map(mv => (
                <div key={mv.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: mv.type === 'in' ? '#dcfce7' : mv.type === 'out' ? '#fee2e2' : '#fef3c7', color: mv.type === 'in' ? '#166534' : mv.type === 'out' ? '#991b1b' : '#92400e' }}>
                    {mv.type === 'in' ? '+' : mv.type === 'out' ? '-' : '~'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{mv.productName}</p>
                    <p className="text-xs text-gray-400">{mv.reason} · {mv.date}</p>
                  </div>
                  <span className="text-sm font-bold" style={{ color: mv.type === 'in' ? '#10B981' : '#EF4444' }}>
                    {mv.type === 'in' ? '+' : ''}{mv.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category chart */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h2 className="font-bold text-gray-800 mb-4">Produits par catégorie</h2>
            {Object.entries(categoryBreakdown).map(([cat, count]) => (
              <div key={cat} className="flex items-center gap-3 mb-2 text-sm">
                <span className="w-28 text-gray-600">{cat}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                  <div className="h-full rounded-full flex items-center px-2 text-white text-xs font-medium"
                    style={{ width: `${(count / totalProducts) * 100}%`, backgroundColor: '#2563EB', minWidth: 30 }}>
                    {count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
