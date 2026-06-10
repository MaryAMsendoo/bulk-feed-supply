// app/admin/products/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Edit, Save, X, TrendingUp, TrendingDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const MOCK_PRODUCTS = [
  { id: "PROD-001", name: "Poultry Grower Mash", pelletSize: "2mm", target: "Broilers, Layers & Growers", basePrice: "₦125,000", pricePerTon: "₦125,000" },
  { id: "PROD-002", name: "Floating Fish Feed", pelletSize: "3mm", target: "Catfish & Tilapia", basePrice: "₦150,000", pricePerTon: "₦150,000" },
];

const MOCK_PRICE_RANGES = [
  { volume: "5-10 Tons", poultry: "₦125,000/ton", fish: "₦150,000/ton" },
  { volume: "10-25 Tons", poultry: "₦120,000/ton", fish: "₦145,000/ton" },
  { volume: "25-50 Tons", poultry: "₦115,000/ton", fish: "₦140,000/ton" },
  { volume: "50+ Tons", poultry: "₦110,000/ton", fish: "₦135,000/ton" },
];

export default function AdminProductsPage() {
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [editForm, setEditForm] = useState({ name: "", basePrice: "" });

  const handleEdit = (product: typeof MOCK_PRODUCTS[0]) => {
    setEditingProduct(product.id);
    setEditForm({ name: product.name, basePrice: product.basePrice });
  };

  const handleSave = (id: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, name: editForm.name, basePrice: editForm.basePrice } : p));
    setEditingProduct(null);
    alert("Product updated successfully!");
  };

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sand-950 mb-2">Products & Pricing</h1>
        <p className="text-sand-600">Manage product information and pricing tiers.</p>
      </div>

      {/* Products List */}
      <div className="space-y-4 mb-10">
        <h2 className="text-lg font-semibold text-sand-950">Products</h2>
        {products.map((product) => (
          <motion.div key={product.id} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5">
            {editingProduct === product.id ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1">Product Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1">Base Price (per ton)</label>
                  <input
                    type="text"
                    value={editForm.basePrice}
                    onChange={(e) => setEditForm({ ...editForm, basePrice: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleSave(product.id)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl text-sm hover:bg-green-700">
                    <Save className="w-4 h-4" /> Save
                  </button>
                  <button onClick={() => setEditingProduct(null)} className="flex items-center gap-2 px-4 py-2 border border-sand-300 text-sand-600 rounded-xl text-sm hover:bg-sand-50">
                    <X className="w-4 h-4" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-sand-950 text-lg">{product.name}</h3>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm">
                    <span className="text-sand-500">Pellet: {product.pelletSize}</span>
                    <span className="text-sand-500">Target: {product.target}</span>
                    <span className="text-primary font-semibold">Base Price: {product.basePrice}/ton</span>
                  </div>
                </div>
                <button onClick={() => handleEdit(product)} className="flex items-center gap-2 px-4 py-2 border border-sand-200 text-sand-600 rounded-xl text-sm hover:bg-primary-50 hover:text-primary transition-colors">
                  <Edit className="w-4 h-4" /> Edit
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Pricing Tiers */}
      <div>
        <h2 className="text-lg font-semibold text-sand-950 mb-4">Volume Pricing Tiers</h2>
        <div className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
          <table className="w-full">
            <thead className="bg-sand-50">
              <tr>
                <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Volume</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Poultry Grower Mash</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Floating Fish Feed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-100">
              {MOCK_PRICE_RANGES.map((range, idx) => (
                <tr key={idx} className="hover:bg-sand-50">
                  <td className="px-5 py-3 text-sm font-medium text-sand-800">{range.volume}</td>
                  <td className="px-5 py-3 text-sm text-sand-600">{range.poultry}</td>
                  <td className="px-5 py-3 text-sm text-sand-600">{range.fish}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-sand-500 mt-3">* Prices are ex-factory and subject to raw material fluctuations.</p>
      </div>

      {/* Price Update Note */}
      <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100">
        <p className="text-sm text-blue-700">
          <TrendingUp className="w-4 h-4 inline mr-1" />
          To update prices across all tiers, go to Settings → Pricing Rules.
        </p>
      </div>
    </motion.div>
  );
}