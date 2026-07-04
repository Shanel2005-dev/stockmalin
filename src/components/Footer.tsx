import { Link } from 'react-router-dom';
import { Package, Phone, Mail, MapPin, Heart } from 'lucide-react';

const PRIMARY = '#2563EB';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: PRIMARY }}>
              <Package size={16} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-base">Stock<span style={{ color: PRIMARY }}>Malin</span></span>
          </div>
          <p className="text-sm leading-relaxed">La solution de gestion de stock intelligente pour les commerçants et PME du Bénin.</p>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Gestion</h4>
          <ul className="space-y-2 text-sm">
            {[{ to: '/', l: 'Tableau de bord' }, { to: '/inventory', l: 'Inventaire' }, { to: '/movements', l: 'Mouvements de stock' }, { to: '/add-product', l: 'Ajouter un produit' }].map(({ to, l }) => (
              <li key={l}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Fournisseurs</h4>
          <ul className="space-y-2 text-sm">
            {[{ to: '/suppliers', l: 'Mes fournisseurs' }, { to: '/suppliers', l: 'Commandes fournisseurs' }, { to: '/movements', l: 'Historique entrées' }].map(({ to, l }) => (
              <li key={l}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" style={{ color: PRIMARY }} /><span>Cotonou, Bénin</span></li>
            <li className="flex items-center gap-2"><Phone size={14} style={{ color: PRIMARY }} /><span>+229 21 31 22 00</span></li>
            <li className="flex items-center gap-2"><Mail size={14} style={{ color: PRIMARY }} /><span>contact@stockmalin.bj</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 StockMalin BJ. Tous droits réservés.</p>
          <p className="flex items-center gap-1">Fait avec <Heart size={10} fill={PRIMARY} style={{ color: PRIMARY }} /> au Bénin</p>
        </div>
      </div>
    </footer>
  );
}
