// app/(main)/dashboard/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText, ShoppingBag, Clock, CheckCircle2,
  ArrowRight, TrendingUp, Package
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// Mock data
const MOCK_QUOTES = [
  { id: "QT-001", date: "2024-01-15", feedType: "Poultry Grower Mash", volume: "10 Tons", status: "accepted" },
  { id: "QT-002", date: "2024-02-01", feedType: "Floating Fish Feed", volume: "5 Tons", status: "pending" },
  { id: "QT-003", date: "2024-01-20", feedType: "Both Products", volume: "25 Tons", status: "reviewed" },
];

const MOCK_ORDERS = [
  { id: "ORD-001", date: "2024-01-20", feedType: "Poultry Grower Mash", volume: "10 Tons", status: "collected", amount: "₦1,250,000" },
  { id: "ORD-002", date: "2024-02-05", feedType: "Floating Fish Feed", volume: "5 Tons", status: "processing", amount: "₦750,000" },
];

export default function DashboardOverview() {
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("mockSession");
    if (session) {
      const { user: sessionUser } = JSON.parse(session);
      setUser(sessionUser);
    }
  }, []);

  const stats = [
    { label: "Pending Quotes", value: MOCK_QUOTES.filter(q => q.status === "pending").length, icon: FileText, color: "bg-accent/10 text-accent-dark" },
    { label: "Active Orders", value: MOCK_ORDERS.filter(o => o.status !== "collected").length, icon: ShoppingBag, color: "bg-primary/10 text-primary" },
    { label: "Total Orders", value: MOCK_ORDERS.length, icon: Package, color: "bg-primary-50 text-primary-dark" },
    { label: "Total Volume", value: "40+ Tons", icon: TrendingUp, color: "bg-green-50 text-green-600" },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-yellow-50 text-yellow-700",
      reviewed: "bg-blue-50 text-blue-700",
      accepted: "bg-green-50 text-green-700",
      declined: "bg-red-50 text-red-700",
      processing: "bg-blue-50 text-blue-700",
      ready_for_collection: "bg-purple-50 text-purple-700",
      collected: "bg-green-50 text-green-700",
    };
    const labels: Record<string, string> = {
      pending: "Pending",
      reviewed: "Reviewed",
      accepted: "Accepted",
      declined: "Declined",
      processing: "Processing",
      ready_for_collection: "Ready for Collection",
      collected: "Collected",
    };
    return (
      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${styles[status] || "bg-sand-100 text-sand-600"}`}>
        {labels[status] || status}
      </span>
    );
  };

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      {/* Welcome Header */}
      <motion.div variants={fadeUp} className="mb-8">
        <h1 className="text-3xl font-bold text-sand-950 mb-2">
          Welcome back, {user?.name?.split(" ")[0] || "Customer"} 👋
        </h1>
        <p className="text-sand-600">
          Track your quotes, manage orders, and request new feed supplies.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-2xl font-bold text-sand-950">{stat.value}</p>
            <p className="text-sm text-sand-600">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Quotes */}
        <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
          <div className="p-5 border-b border-sand-100 flex items-center justify-between">
            <h2 className="font-bold text-sand-950">Recent Quotes</h2>
            <Link href="/dashboard/quotes" className="text-sm text-primary hover:text-primary-dark no-underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-sand-100">
            {MOCK_QUOTES.slice(0, 3).map((quote) => (
              <div key={quote.id} className="p-5 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sand-950">{quote.feedType}</p>
                  <p className="text-sm text-sand-500">{quote.volume} • {quote.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  {getStatusBadge(quote.status)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
          <div className="p-5 border-b border-sand-100 flex items-center justify-between">
            <h2 className="font-bold text-sand-950">Recent Orders</h2>
            <Link href="/dashboard/orders" className="text-sm text-primary hover:text-primary-dark no-underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-sand-100">
            {MOCK_ORDERS.slice(0, 3).map((order) => (
              <div key={order.id} className="p-5 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sand-950">{order.feedType}</p>
                  <p className="text-sm text-sand-500">{order.volume} • {order.amount}</p>
                </div>
                <div>
                  {getStatusBadge(order.status)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Action */}
      <motion.div variants={fadeUp} className="mt-8 bg-primary rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-bold text-lg mb-1">Need more feed?</h3>
            <p className="text-primary-light text-sm">Submit a new quote request and we'll respond within 24 hours.</p>
          </div>
          <Link
            href="/dashboard/new-quote"
            className="px-6 py-3 bg-accent hover:bg-accent-dark text-sand-950 font-semibold rounded-xl transition-all no-underline"
          >
            Request New Quote →
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}