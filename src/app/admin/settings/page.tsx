// app/admin/settings/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, Users, TrendingUp, Bell, Shield, Mail,
  Plus, Trash2, Edit2, Save, X, UserPlus,
  DollarSign, Package as PackageIcon, AlertCircle
} from "lucide-react";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// Mock admin users
const MOCK_ADMINS = [
  { id: "ADM-001", name: "John Admin", email: "admin@bulkfeedsupply.com", role: "Super Admin", lastActive: "2024-02-15" },
  { id: "ADM-002", name: "Sarah Manager", email: "sarah@bulkfeedsupply.com", role: "Operations Manager", lastActive: "2024-02-14" },
  { id: "ADM-003", name: "Mike Sales", email: "mike@bulkfeedsupply.com", role: "Sales Admin", lastActive: "2024-02-13" },
];

// Mock pricing rules
const MOCK_PRICING_RULES = [
  { id: "PRICE-001", product: "Poultry Grower Mash", volume: "5-10 Tons", price: "₦125,000", perUnit: "per ton" },
  { id: "PRICE-002", product: "Poultry Grower Mash", volume: "10-25 Tons", price: "₦120,000", perUnit: "per ton" },
  { id: "PRICE-003", product: "Poultry Grower Mash", volume: "25-50 Tons", price: "₦115,000", perUnit: "per ton" },
  { id: "PRICE-004", product: "Poultry Grower Mash", volume: "50+ Tons", price: "₦110,000", perUnit: "per ton" },
  { id: "PRICE-005", product: "Floating Fish Feed", volume: "5-10 Tons", price: "₦150,000", perUnit: "per ton" },
  { id: "PRICE-006", product: "Floating Fish Feed", volume: "10-25 Tons", price: "₦145,000", perUnit: "per ton" },
  { id: "PRICE-007", product: "Floating Fish Feed", volume: "25-50 Tons", price: "₦140,000", perUnit: "per ton" },
  { id: "PRICE-008", product: "Floating Fish Feed", volume: "50+ Tons", price: "₦135,000", perUnit: "per ton" },
];

const VOLUME_TIERS = ["5-10 Tons", "10-25 Tons", "25-50 Tons", "50+ Tons"];
const PRODUCTS = ["Poultry Grower Mash", "Floating Fish Feed"];

type TabType = "admins" | "pricing" | "general";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("admins");
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [showAddPriceRule, setShowAddPriceRule] = useState(false);
  const [admins, setAdmins] = useState(MOCK_ADMINS);
  const [pricingRules, setPricingRules] = useState(MOCK_PRICING_RULES);
  const [saved, setSaved] = useState(false);
  
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", role: "Admin" });
  const [newPriceRule, setNewPriceRule] = useState({ product: "", volume: "", price: "" });
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [editPriceValue, setEditPriceValue] = useState("");

  const handleAddAdmin = () => {
    if (newAdmin.name && newAdmin.email) {
      setAdmins([
        ...admins,
        {
          id: `ADM-${Date.now()}`,
          name: newAdmin.name,
          email: newAdmin.email,
          role: newAdmin.role,
          lastActive: "Never",
        },
      ]);
      setNewAdmin({ name: "", email: "", role: "Admin" });
      setShowAddAdmin(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const handleDeleteAdmin = (id: string) => {
    setAdmins(admins.filter(a => a.id !== id));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleAddPriceRule = () => {
    if (newPriceRule.product && newPriceRule.volume && newPriceRule.price) {
      setPricingRules([
        ...pricingRules,
        {
          id: `PRICE-${Date.now()}`,
          product: newPriceRule.product,
          volume: newPriceRule.volume,
          price: newPriceRule.price,
          perUnit: "per ton",
        },
      ]);
      setNewPriceRule({ product: "", volume: "", price: "" });
      setShowAddPriceRule(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const handleEditPrice = (id: string, newPrice: string) => {
    setPricingRules(pricingRules.map(rule => 
      rule.id === id ? { ...rule, price: newPrice } : rule
    ));
    setEditingPriceId(null);
    setEditPriceValue("");
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDeletePriceRule = (id: string) => {
    setPricingRules(pricingRules.filter(rule => rule.id !== id));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: "admins" as TabType, label: "Admin Users", icon: Users },
    { id: "pricing" as TabType, label: "Pricing Rules", icon: TrendingUp },
    { id: "general" as TabType, label: "General Settings", icon: Settings },
  ];

  // Group pricing rules by product for better mobile display
  const poultryRules = pricingRules.filter(r => r.product === "Poultry Grower Mash");
  const fishRules = pricingRules.filter(r => r.product === "Floating Fish Feed");

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      <div className="mb-6 md:mb-8">
        <h1 className="text-xl md:text-2xl font-bold text-sand-950 mb-2">Settings</h1>
        <p className="text-sand-600 text-sm md:text-base">Manage admin users, pricing rules, and system preferences.</p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="mb-6 p-3 bg-green-50 rounded-xl border border-green-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-green-600" />
          <p className="text-sm text-green-700">Changes saved successfully!</p>
        </div>
      )}

      {/* Tabs - Responsive */}
      <div className="flex flex-wrap gap-1 sm:gap-2 border-b border-sand-100 mb-6 md:mb-8 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-medium rounded-t-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-primary text-white"
                : "text-sand-600 hover:text-primary hover:bg-sand-100"
            }`}
          >
            <tab.icon className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ===== ADMIN USERS TAB ===== */}
      {activeTab === "admins" && (
        <motion.div variants={stagger} className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-sand-950">Admin Users</h2>
            <button
              onClick={() => setShowAddAdmin(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm hover:bg-primary-dark transition-all"
            >
              <UserPlus className="w-4 h-4" /> Add Admin
            </button>
          </div>

          {/* Add Admin Form */}
          {showAddAdmin && (
            <div className="bg-sand-50 rounded-2xl p-4 md:p-5 border border-sand-200">
              <h3 className="font-semibold text-sand-950 mb-4">Add New Admin User</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                  className="px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                  className="px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary"
                />
                <select
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                  className="px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary bg-white"
                >
                  <option value="Admin">Admin</option>
                  <option value="Super Admin">Super Admin</option>
                  <option value="Operations Manager">Operations Manager</option>
                  <option value="Sales Admin">Sales Admin</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button onClick={handleAddAdmin} className="px-4 py-2 bg-primary text-white rounded-xl text-sm hover:bg-primary-dark">
                  Add Admin
                </button>
                <button onClick={() => setShowAddAdmin(false)} className="px-4 py-2 border border-sand-300 text-sand-600 rounded-xl text-sm hover:bg-sand-100">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Admins List - Table hidden on mobile, card view visible */}
          <div className="hidden md:block bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-sand-50">
                  <tr>
                    <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Name</th>
                    <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Email</th>
                    <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Role</th>
                    <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Last Active</th>
                    <th className="px-5 py-3 text-right text-sm font-semibold text-sand-950">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-100">
                  {admins.map((admin) => (
                    <tr key={admin.id} className="hover:bg-sand-50">
                      <td className="px-5 py-3 text-sm font-medium text-sand-800">{admin.name}</td>
                      <td className="px-5 py-3 text-sm text-sand-600">{admin.email}</td>
                      <td className="px-5 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                          admin.role === "Super Admin" ? "bg-purple-50 text-purple-700" : "bg-blue-50 text-blue-700"
                        }`}>
                          {admin.role}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-sm text-sand-500">{admin.lastActive}</td>
                      <td className="px-5 py-3 text-right">
                        {admin.email !== "admin@bulkfeedsupply.com" && (
                          <button onClick={() => handleDeleteAdmin(admin.id)} className="text-red-500 hover:text-red-700 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View for Admins */}
          <div className="md:hidden space-y-4">
            {admins.map((admin) => (
              <div key={admin.id} className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-sand-950">{admin.name}</h3>
                    <p className="text-sm text-sand-500">{admin.email}</p>
                  </div>
                  {admin.email !== "admin@bulkfeedsupply.com" && (
                    <button onClick={() => handleDeleteAdmin(admin.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-sand-100">
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                    admin.role === "Super Admin" ? "bg-purple-50 text-purple-700" : "bg-blue-50 text-blue-700"
                  }`}>
                    {admin.role}
                  </span>
                  <span className="text-xs text-sand-500">Last active: {admin.lastActive}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-sm text-blue-700">
              <Shield className="w-4 h-4 inline mr-1" />
              Super Admins have full system access. Regular Admins can manage orders and quotes but cannot add other admins.
            </p>
          </div>
        </motion.div>
      )}

      {/* ===== PRICING RULES TAB - FULLY RESPONSIVE ===== */}
      {activeTab === "pricing" && (
        <motion.div variants={stagger} className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-sand-950">Volume-Based Pricing</h2>
              <p className="text-sm text-sand-500 mt-1">Configure pricing tiers for each product</p>
            </div>
            <button
              onClick={() => setShowAddPriceRule(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm hover:bg-primary-dark transition-all"
            >
              <Plus className="w-4 h-4" /> Add Price Rule
            </button>
          </div>

          {/* Add Price Rule Form */}
          {showAddPriceRule && (
            <div className="bg-sand-50 rounded-2xl p-4 md:p-5 border border-sand-200">
              <h3 className="font-semibold text-sand-950 mb-4">Add New Price Rule</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <select
                  value={newPriceRule.product}
                  onChange={(e) => setNewPriceRule({ ...newPriceRule, product: e.target.value })}
                  className="px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary bg-white"
                >
                  <option value="">Select Product</option>
                  {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <select
                  value={newPriceRule.volume}
                  onChange={(e) => setNewPriceRule({ ...newPriceRule, volume: e.target.value })}
                  className="px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary bg-white"
                >
                  <option value="">Select Volume Tier</option>
                  {VOLUME_TIERS.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
                <input
                  type="text"
                  placeholder="Price (e.g., ₦125,000)"
                  value={newPriceRule.price}
                  onChange={(e) => setNewPriceRule({ ...newPriceRule, price: e.target.value })}
                  className="px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex gap-3">
                <button onClick={handleAddPriceRule} className="px-4 py-2 bg-primary text-white rounded-xl text-sm hover:bg-primary-dark">
                  Add Price Rule
                </button>
                <button onClick={() => setShowAddPriceRule(false)} className="px-4 py-2 border border-sand-300 text-sand-600 rounded-xl text-sm hover:bg-sand-100">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Desktop Table View (hidden on mobile) */}
          <div className="hidden lg:block bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-sand-50">
                  <tr>
                    <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Product</th>
                    <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Volume Tier</th>
                    <th className="px-5 py-3 text-left text-sm font-semibold text-sand-950">Price</th>
                    <th className="px-5 py-3 text-right text-sm font-semibold text-sand-950">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-100">
                  {pricingRules.map((rule) => (
                    <tr key={rule.id} className="hover:bg-sand-50">
                      <td className="px-5 py-3 text-sm font-medium text-sand-800">{rule.product}</td>
                      <td className="px-5 py-3 text-sm text-sand-600">{rule.volume}</td>
                      <td className="px-5 py-3 text-sm">
                        {editingPriceId === rule.id ? (
                          <input
                            type="text"
                            value={editPriceValue}
                            onChange={(e) => setEditPriceValue(e.target.value)}
                            className="px-2 py-1 w-32 rounded-lg border border-sand-300 text-sm"
                            placeholder={rule.price}
                            autoFocus
                          />
                        ) : (
                          <span className="font-semibold text-primary">{rule.price}</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {editingPriceId === rule.id ? (
                            <>
                              <button onClick={() => handleEditPrice(rule.id, editPriceValue)} className="text-green-600 hover:text-green-700">
                                <Save className="w-4 h-4" />
                              </button>
                              <button onClick={() => setEditingPriceId(null)} className="text-sand-500 hover:text-sand-700">
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button onClick={() => {
                                setEditingPriceId(rule.id);
                                setEditPriceValue(rule.price);
                              }} className="text-sand-500 hover:text-primary transition-colors">
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDeletePriceRule(rule.id)} className="text-red-500 hover:text-red-700 transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View for Pricing Rules (shows on tablet and mobile) */}
          <div className="lg:hidden space-y-6">
            {/* Poultry Section */}
            <div>
              <h3 className="font-semibold text-sand-950 mb-3 flex items-center gap-2">
                <PackageIcon className="w-4 h-4 text-primary" />
                Poultry Grower Mash
              </h3>
              <div className="space-y-3">
                {poultryRules.map((rule) => (
                  <div key={rule.id} className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-medium text-sand-950">{rule.volume}</p>
                        <p className="text-xs text-sand-500">{rule.perUnit}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {editingPriceId === rule.id ? (
                          <>
                            <button onClick={() => handleEditPrice(rule.id, editPriceValue)} className="text-green-600 hover:text-green-700">
                              <Save className="w-4 h-4" />
                            </button>
                            <button onClick={() => setEditingPriceId(null)} className="text-sand-500 hover:text-sand-700">
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => {
                              setEditingPriceId(rule.id);
                              setEditPriceValue(rule.price);
                            }} className="text-sand-500 hover:text-primary transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeletePriceRule(rule.id)} className="text-red-500 hover:text-red-700 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-sand-100">
                      {editingPriceId === rule.id ? (
                        <input
                          type="text"
                          value={editPriceValue}
                          onChange={(e) => setEditPriceValue(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-sand-300 text-sm"
                          placeholder={rule.price}
                          autoFocus
                        />
                      ) : (
                        <p className="text-lg font-bold text-primary">{rule.price}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fish Section */}
            <div>
              <h3 className="font-semibold text-sand-950 mb-3 flex items-center gap-2">
                <PackageIcon className="w-4 h-4 text-primary" />
                Floating Fish Feed
              </h3>
              <div className="space-y-3">
                {fishRules.map((rule) => (
                  <div key={rule.id} className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-medium text-sand-950">{rule.volume}</p>
                        <p className="text-xs text-sand-500">{rule.perUnit}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {editingPriceId === rule.id ? (
                          <>
                            <button onClick={() => handleEditPrice(rule.id, editPriceValue)} className="text-green-600 hover:text-green-700">
                              <Save className="w-4 h-4" />
                            </button>
                            <button onClick={() => setEditingPriceId(null)} className="text-sand-500 hover:text-sand-700">
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => {
                              setEditingPriceId(rule.id);
                              setEditPriceValue(rule.price);
                            }} className="text-sand-500 hover:text-primary transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeletePriceRule(rule.id)} className="text-red-500 hover:text-red-700 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-sand-100">
                      {editingPriceId === rule.id ? (
                        <input
                          type="text"
                          value={editPriceValue}
                          onChange={(e) => setEditPriceValue(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-sand-300 text-sm"
                          placeholder={rule.price}
                          autoFocus
                        />
                      ) : (
                        <p className="text-lg font-bold text-primary">{rule.price}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
            <p className="text-sm text-yellow-700">
              <DollarSign className="w-4 h-4 inline mr-1" />
              Prices are quoted in Nigerian Naira (₦) and are ex-factory. Volume discounts apply automatically based on customer&apos;s monthly volume.
            </p>
          </div>
        </motion.div>
      )}

      {/* ===== GENERAL SETTINGS TAB - RESPONSIVE ===== */}
      {activeTab === "general" && (
        <motion.div variants={stagger} className="space-y-6">
          {/* Company Info */}
          <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4 md:p-6">
            <h2 className="text-base md:text-lg font-semibold text-sand-950 mb-4 flex items-center gap-2">
              <PackageIcon className="w-5 h-5 text-primary" />
              Company Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">Company Name</label>
                <input type="text" defaultValue="Bulk Feed Supply Company Ltd." className="w-full px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">Email Address</label>
                <input type="email" defaultValue="sales@bulkfeedsupply.com" className="w-full px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">Phone Number</label>
                <input type="tel" defaultValue="+234 (0) 123 456 7890" className="w-full px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">Address</label>
                <input type="text" defaultValue="Industrial Layout, Naka Road, Makurdi, Benue State" className="w-full px-4 py-2 rounded-xl border border-sand-300 focus:outline-none focus:border-primary" />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4 md:p-6">
            <h2 className="text-base md:text-lg font-semibold text-sand-950 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              Notification Preferences
            </h2>
            <div className="space-y-3">
              <label className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-sand-50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-medium text-sand-800 text-sm">Email notifications for new quotes</p>
                  <p className="text-xs text-sand-500">Receive an email when a customer submits a quote request</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-sand-300 text-primary focus:ring-primary shrink-0" />
              </label>
              <label className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-sand-50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-medium text-sand-800 text-sm">Email notifications for new orders</p>
                  <p className="text-xs text-sand-500">Receive an email when a customer confirms an order</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-sand-300 text-primary focus:ring-primary shrink-0" />
              </label>
              <label className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-sand-50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-medium text-sand-800 text-sm">Daily summary report</p>
                  <p className="text-xs text-sand-500">Receive a daily email with key metrics and pending tasks</p>
                </div>
                <input type="checkbox" className="w-5 h-5 rounded border-sand-300 text-primary focus:ring-primary shrink-0" />
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="w-full sm:w-auto px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
              <Save className="w-4 h-4" /> Save General Settings
            </button>
          </div>

          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-sm text-blue-700">
              <Mail className="w-4 h-4 inline mr-1" />
              Notification emails will be sent to all admin users. To change individual preferences, update each admin&apos;s profile.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}