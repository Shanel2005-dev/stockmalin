import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle } from 'lucide-react';
import { useStockStore } from '../store/stockStore';
import type { Product } from '../types';

const schema = z.object({
  name: z.string().min(3, 'Nom requis'),
  sku: z.string().min(2, 'SKU requis'),
  category: z.string().min(1, 'Catégorie requise'),
  barcode: z.string().min(8, 'Code-barres requis (8+ chiffres)'),
  quantity: z.coerce.number().min(0),
  minStock: z.coerce.number().min(1),
  buyPrice: z.coerce.number().min(1),
  sellPrice: z.coerce.number().min(1),
  supplier: z.string().min(2),
  location: z.string().min(2),
});
type FormData = z.infer<typeof schema>;

export default function AddProductPage() {
  const navigate = useNavigate();
  const { addProduct } = useStockStore();
  const [saved, setSaved] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    const newProduct: Product = {
      id: `p${Date.now()}`,
      ...data,
      lastUpdated: new Date().toLocaleDateString('fr-FR'),
    };
    addProduct(newProduct);
    setSaved(true);
  };

  if (saved) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-10 shadow-lg text-center max-w-md">
          <CheckCircle size={56} className="mx-auto mb-4" style={{ color: '#2563EB' }} />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Produit ajouté !</h2>
          <p className="text-gray-500 mb-6">Le produit est disponible dans votre inventaire.</p>
          <button onClick={() => navigate('/inventory')} className="text-white px-8 py-3 rounded-xl font-semibold" style={{ backgroundColor: '#2563EB' }}>
            Voir l'inventaire
          </button>
        </div>
      </div>
    );
  }

  const Field = ({ label, name, type = 'text', placeholder }: { label: string; name: keyof FormData; type?: string; placeholder?: string }) => (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1.5 block">{label}</label>
      <input {...register(name)} type={type} placeholder={placeholder}
        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400" />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]?.message as string}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Ajouter un produit</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Nom du produit *" name="name" placeholder="Ex: Riz Perfecta 25kg" />
            <Field label="SKU *" name="sku" placeholder="Ex: SMS-009" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Catégorie *</label>
              <select {...register('category')} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 bg-white">
                <option value="">Choisir...</option>
                {['Alimentation', 'Hygiène', 'Électronique', 'Électroménager', 'Construction', 'Bureau'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <Field label="Code-barres *" name="barcode" placeholder="Ex: 6291041500213" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Quantité initiale" name="quantity" type="number" placeholder="0" />
            <Field label="Stock minimum" name="minStock" type="number" placeholder="10" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Prix achat (FCFA)" name="buyPrice" type="number" placeholder="5000" />
            <Field label="Prix vente (FCFA)" name="sellPrice" type="number" placeholder="7000" />
          </div>
          <Field label="Fournisseur" name="supplier" placeholder="Nom du fournisseur" />
          <Field label="Emplacement" name="location" placeholder="Ex: Rayon A-1" />

          <button type="submit" className="w-full text-white py-3.5 rounded-xl font-bold text-lg" style={{ backgroundColor: '#2563EB' }}>
            Enregistrer le produit
          </button>
        </form>
      </div>
    </div>
  );
}
