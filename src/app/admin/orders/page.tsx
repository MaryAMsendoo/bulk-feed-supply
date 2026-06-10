// app/admin/orders/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Package, Truck, CheckCircle, Clock, Eye, Calendar } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const MOCK_ORDERS = [
  { id: "ORD-001", customer: "Adeyemi Farms", feedType: "Poultry", volume: "10 Tons", amount: "₦1,250,000", date: "2024-02-10", status: "processing", collectionDate: null },
  { id: "ORD-002", customer: "Fish Farm Ltd", feedType: "Fish", volume: "5 Tons", amount: "₦750,000", date: "2024-02-08", status: "ready_for_collection", collectionDate: "2024-02-15" },
  { id: "ORD-003", customer: "Green Pastures", feedType: "Both", volume: "25 Tons", amount: "₦2,850,000", date: "2024-02-05", status: "collected", collectionDate: "2024-02-12" },
];

const getStatusConfig = (status: string) => {
  const config: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
    processing: { label: "Processing", icon: <Clock className="w-4 h-4" />, color: "bg-blue-50 text-blue-700" },
    ready_for_collection: { label: "Ready for Collection", icon: <Truck className="w-4 h-4" />, color: "bg-purple-50 text-purple-700" },
    collected: { label: "Collected", icon: <CheckCircle className="w-4 h-4" />, color: "bg-green-50 text-green-700" },
  };
  return config[status];
};

export default function AdminOrdersPage() {
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<typeof MOCK_ORDERS[0] | null>(null);
  const [collectionDate, setCollectionDate] = useState("");

  const filteredOrders = MOCK_ORDERS.filter(o => filter === "all" ? true : o.status === filter);

  const handleStatusUpdate = (status: string) => {
    console.log(`Updating order ${selectedOrder?.id} to ${status}`);
    alert(`Order ${selectedOrder?.id} updated to ${status}`);
    setSelectedOrder(null);
  };

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sand-950 mb-2">Orders</h1>
        <p className="text-sand-600">Manage and track all customer orders.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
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
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const statusConfig = getStatusConfig(order.status);
          return (
            <motion.div key={order.id} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
              <div className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-sand-950">{order.customer}</h3>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${statusConfig.color}`}>
                        {statusConfig.icon}
                        {statusConfig.label}
                      </span>
                    </div>
                    <p className="text-sm text-sand-500">Order #{order.id} • {order.date}</p>
                  </div>
                  <p className="text-lg font-bold text-primary">{order.amount}</p>
                </div>

                <div className="flex flex-wrap gap-4 text-sm mb-4">
                  <div><span className="text-sand-500">Feed:</span> <span className="font-medium text-sand-800">{order.feedType}</span></div>
                  <div><span className="text-sand-500">Volume:</span> <span className="font-medium text-sand-800">{order.volume}</span></div>
                  <div><span className="text-sand-500">Collection:</span> <span className="font-medium text-sand-800">{order.collectionDate || "Not set"}</span></div>
                </div>

                <button
                  onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                  className="text-primary hover:text-primary-dark text-sm font-medium flex items-center gap-1"
                >
                  <Eye className="w-3 h-3" /> {selectedOrder?.id === order.id ? "Close" : "Update Status"}
                </button>

                {selectedOrder?.id === order.id && (
                  <div className="mt-4 pt-4 border-t border-sand-100">
                    <div className="flex flex-wrap gap-3">
                      {order.status === "processing" && (
                        <button
                          onClick={() => {
                            if (collectionDate) {
                              handleStatusUpdate("ready_for_collection");
                            } else {
                              alert("Please set a collection date");
                            }
                          }}
                          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-all text-sm cursor-pointer"
                        >
                          <Truck className="w-4 h-4 inline mr-2" />
                          Mark Ready for Collection
                        </button>
                      )}
                      {order.status === "ready_for_collection" && (
                        <button
                          onClick={() => handleStatusUpdate("collected")}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all text-sm cursor-pointer"
                        >
                          <CheckCircle className="w-4 h-4 inline mr-2" />
                          Mark as Collected
                        </button>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-sand-500" />
                        <input
                          type="date"
                          value={collectionDate}
                          onChange={(e) => setCollectionDate(e.target.value)}
                          className="px-3 py-2 rounded-xl border border-sand-300 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}