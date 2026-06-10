// app/admin/customers/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Mail, Phone, MapPin, Search, Eye, ShoppingBag, FileText } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const MOCK_CUSTOMERS = [
  { id: "CUST-001", name: "John Adeyemi", company: "Adeyemi Farms", email: "john@adeyemifarms.com", phone: "+234 801 234 5678", location: "Oyo State", orders: 5, totalSpent: "₦8,450,000", joined: "2024-01-15" },
  { id: "CUST-002", name: "Blessing Okoro", company: "Fish Farm Ltd", email: "blessing@fishfarm.com", phone: "+234 802 345 6789", location: "Delta State", orders: 3, totalSpent: "₦2,250,000", joined: "2024-01-20" },
  { id: "CUST-003", name: "Michael Okafor", company: "Green Pastures", email: "michael@greenpastures.com", phone: "+234 803 456 7890", location: "Enugu State", orders: 8, totalSpent: "₦12,750,000", joined: "2023-12-10" },
  { id: "CUST-004", name: "Fatima Bello", company: "Catfish Coop", email: "fatima@catfishcoop.com", phone: "+234 804 567 8901", location: "Kaduna State", orders: 2, totalSpent: "₦1,500,000", joined: "2024-02-01" },
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<typeof MOCK_CUSTOMERS[0] | null>(null);

  const filteredCustomers = MOCK_CUSTOMERS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sand-950 mb-2">Customers</h1>
        <p className="text-sand-600">Manage and view customer information.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4">
          <p className="text-2xl font-bold text-sand-950">{MOCK_CUSTOMERS.length}</p>
          <p className="text-sm text-sand-600">Total Customers</p>
        </div>
        <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4">
          <p className="text-2xl font-bold text-sand-950">18</p>
          <p className="text-sm text-sand-600">Total Orders</p>
        </div>
        <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4">
          <p className="text-2xl font-bold text-sand-950">₦24.95M</p>
          <p className="text-sm text-sand-600">Total Revenue</p>
        </div>
        <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-4">
          <p className="text-2xl font-bold text-sand-950">5</p>
          <p className="text-sm text-sand-600">New This Month</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-400" />
        <input
          type="text"
          placeholder="Search customers by name, company, or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-3 rounded-xl border border-sand-200 text-sm focus:outline-none focus:border-primary"
        />
      </div>

      {/* Customers List */}
      <div className="space-y-4">
        {filteredCustomers.map((customer) => (
          <motion.div key={customer.id} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
            <div className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                      <span className="text-primary font-bold">{customer.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-sand-950">{customer.name}</h3>
                      <p className="text-sm text-sand-500">{customer.company}</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCustomer(selectedCustomer?.id === customer.id ? null : customer)}
                  className="text-primary hover:text-primary-dark text-sm font-medium flex items-center gap-1"
                >
                  <Eye className="w-3 h-3" /> {selectedCustomer?.id === customer.id ? "Close" : "View Details"}
                </button>
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-sand-400" />{customer.email}</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-sand-400" />{customer.phone}</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-sand-400" />{customer.location}</div>
              </div>

              {selectedCustomer?.id === customer.id && (
                <div className="mt-5 pt-5 border-t border-sand-100">
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="p-3 bg-sand-50 rounded-xl">
                      <p className="text-xs text-sand-500">Total Orders</p>
                      <p className="text-lg font-bold text-sand-950">{customer.orders}</p>
                    </div>
                    <div className="p-3 bg-sand-50 rounded-xl">
                      <p className="text-xs text-sand-500">Total Spent</p>
                      <p className="text-lg font-bold text-primary">{customer.totalSpent}</p>
                    </div>
                    <div className="p-3 bg-sand-50 rounded-xl">
                      <p className="text-xs text-sand-500">Customer Since</p>
                      <p className="text-sm font-medium text-sand-800">{customer.joined}</p>
                    </div>
                    <div className="p-3 bg-sand-50 rounded-xl">
                      <p className="text-xs text-sand-500">Customer ID</p>
                      <p className="text-sm font-medium text-sand-800">{customer.id}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/admin/orders?customer=${customer.id}`} className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm hover:bg-primary/20 transition-colors no-underline">
                      <ShoppingBag className="w-4 h-4" /> View Orders
                    </Link>
                    <Link href={`/admin/quotes?customer=${customer.id}`} className="flex items-center gap-2 px-4 py-2 bg-sand-100 text-sand-700 rounded-xl text-sm hover:bg-sand-200 transition-colors no-underline">
                      <FileText className="w-4 h-4" /> View Quotes
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}