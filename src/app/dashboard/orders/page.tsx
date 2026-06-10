// app/(main)/dashboard/orders/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, CheckCircle, Clock, Truck, Building2, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// Mock orders data
const MOCK_ORDERS = [
  { id: "ORD-001", date: "2024-01-20", feedType: "Poultry Grower Mash", volume: "10 Tons", packaging: "50kg Bags", status: "collected", amount: "₦1,250,000", collectionDate: "2024-02-01" },
  { id: "ORD-002", date: "2024-02-05", feedType: "Floating Fish Feed", volume: "5 Tons", packaging: "Jumbo Bags", status: "processing", amount: "₦750,000", collectionDate: null },
  { id: "ORD-003", date: "2024-01-28", feedType: "Both Products", volume: "25 Tons", packaging: "Mixed", status: "ready_for_collection", amount: "₦2,850,000", collectionDate: "2024-02-15" },
];

const getStatusConfig = (status: string) => {
  const config: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
    processing: { label: "Processing", icon: <Clock className="w-4 h-4" />, color: "bg-blue-50 text-blue-700" },
    ready_for_collection: { label: "Ready for Collection", icon: <Truck className="w-4 h-4" />, color: "bg-purple-50 text-purple-700" },
    collected: { label: "Collected", icon: <CheckCircle className="w-4 h-4" />, color: "bg-green-50 text-green-700" },
  };
  return config[status] || config.processing;
};

export default function OrdersPage() {
  const [filter, setFilter] = useState("all");

  const filteredOrders = MOCK_ORDERS.filter(o => filter === "all" ? true : o.status === filter);

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      <motion.div variants={fadeUp} className="mb-8">
        <h1 className="text-3xl font-bold text-sand-950 mb-2">My Orders</h1>
        <p className="text-sand-600">Track your confirmed orders and collection status.</p>
      </motion.div>

      {/* Filters */}
      <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-6">
        {["all", "processing", "ready_for_collection", "collected"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              filter === f
                ? "bg-primary text-white"
                : "bg-white text-sand-600 hover:bg-sand-100 border border-sand-200"
            }`}
          >
            {f === "ready_for_collection" ? "Ready for Collection" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* Orders List */}
      <motion.div variants={stagger} className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-sand-100 p-12 text-center">
            <Package className="w-12 h-12 text-sand-400 mx-auto mb-4" />
            <p className="text-sand-600">No orders found.</p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const statusConfig = getStatusConfig(order.status);
            return (
              <motion.div key={order.id} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-sand-950">{order.feedType}</h3>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${statusConfig.color}`}>
                        {statusConfig.icon}
                        {statusConfig.label}
                      </span>
                    </div>
                    <p className="text-sm text-sand-500">Order #{order.id} • {order.date}</p>
                  </div>
                  <p className="text-lg font-bold text-primary">{order.amount}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-xs text-sand-500">Volume</p>
                    <p className="font-medium text-sand-800">{order.volume}</p>
                  </div>
                  <div>
                    <p className="text-xs text-sand-500">Packaging</p>
                    <p className="font-medium text-sand-800">{order.packaging}</p>
                  </div>
                  <div>
                    <p className="text-xs text-sand-500">Collection Date</p>
                    <p className="font-medium text-sand-800">{order.collectionDate || "To be confirmed"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-sand-500">Collection Location</p>
                    <p className="font-medium text-sand-800">Makurdi, Benue</p>
                  </div>
                </div>

                {order.status === "ready_for_collection" && (
                  <div className="mt-3 p-3 bg-purple-50 rounded-xl flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-purple-600" />
                      <span className="text-sm text-purple-800">Your order is ready for collection at our Makurdi facility.</span>
                    </div>
                    <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer">
                      Get Directions
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </motion.div>
    </motion.div>
  );
}