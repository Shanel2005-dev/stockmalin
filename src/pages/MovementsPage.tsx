import { useStockStore } from '../store/stockStore';
import { ArrowDownCircle, ArrowUpCircle, SlidersHorizontal } from 'lucide-react';

export default function MovementsPage() {
  const { movements } = useStockStore();

  const typeConfig = {
    in: { icon: ArrowDownCircle, color: '#10B981', label: 'Entrée', bg: '#dcfce7' },
    out: { icon: ArrowUpCircle, color: '#EF4444', label: 'Sortie', bg: '#fee2e2' },
    adjustment: { icon: SlidersHorizontal, color: '#F59E0B', label: 'Ajustement', bg: '#fef3c7' },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Historique des mouvements</h1>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {(['in', 'out', 'adjustment'] as const).map(type => {
            const cfg = typeConfig[type];
            const count = movements.filter(m => m.type === type).length;
            return (
              <div key={type} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: cfg.bg }}>
                  <cfg.icon size={18} style={{ color: cfg.color }} />
                </div>
                <div>
                  <p className="text-xl font-bold" style={{ color: cfg.color }}>{count}</p>
                  <p className="text-xs text-gray-500">{cfg.label}s</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Type', 'Produit', 'Quantité', 'Raison', 'Date', 'Utilisateur'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {movements.map(mv => {
                const cfg = typeConfig[mv.type];
                const Icon = cfg.icon;
                return (
                  <tr key={mv.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: cfg.bg, color: cfg.color }}>
                        <Icon size={11} />{cfg.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-800">{mv.productName}</td>
                    <td className="px-4 py-3 font-bold" style={{ color: cfg.color }}>
                      {mv.type === 'in' ? '+' : mv.type === 'out' ? '-' : '±'}{mv.quantity}
                    </td>
                    <td className="px-4 py-3 text-gray-500 max-w-xs truncate">{mv.reason}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{mv.date}</td>
                    <td className="px-4 py-3 text-gray-400">{mv.user}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
