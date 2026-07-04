import { Phone, Mail, Package } from 'lucide-react';
import { mockSuppliers } from '../data/mock';

export default function SuppliersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Fournisseurs</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockSuppliers.map(supplier => (
            <div key={supplier.id} className="bg-white rounded-2xl shadow-sm p-5">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: '#dbeafe' }}>
                <Package size={22} style={{ color: '#2563EB' }} />
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-1">{supplier.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{supplier.contact}</p>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2 text-gray-500">
                  <Phone size={14} /><span>{supplier.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Mail size={14} /><span>{supplier.email}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mb-4">
                {supplier.categories.map(c => (
                  <span key={c} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#dbeafe', color: '#2563EB' }}>{c}</span>
                ))}
              </div>
              <button className="w-full text-white py-2.5 rounded-xl text-sm font-semibold" style={{ backgroundColor: '#F97316' }}>
                Passer une commande
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
