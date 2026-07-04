import { Link } from 'react-router-dom';
import { Package, LayoutDashboard, ArrowLeftRight, PlusCircle, Users } from 'lucide-react';
import { useStockStore } from '../store/stockStore';

export default function Navbar() {
  const lowStock = useStockStore(s => s.products.filter(p => p.quantity <= p.minStock).length);

  return (
    <nav style={{ backgroundColor: '#2563EB' }} className="text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <Package size={22} style={{ color: '#F97316' }} />
          <span>Stock<span style={{ color: '#F97316' }}>Malin</span></span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium">
          <Link to="/" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><LayoutDashboard size={16} />Dashboard</Link>
          <Link to="/inventory" className="flex items-center gap-2 hover:text-blue-200 transition-colors relative">
            <Package size={16} />Inventaire
            {lowStock > 0 && <span className="bg-orange-500 text-white text-xs rounded-full px-1.5 py-0.5 font-bold">{lowStock}</span>}
          </Link>
          <Link to="/movements" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><ArrowLeftRight size={16} />Mouvements</Link>
          <Link to="/add-product" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><PlusCircle size={16} />Ajouter</Link>
          <Link to="/suppliers" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><Users size={16} />Fournisseurs</Link>
        </div>
      </div>
    </nav>
  );
}
