// app/admin/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText, ShoppingBag, Users, Package,
  TrendingUp, Eye, ArrowRight, Clock, CheckCircle, AlertCircle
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
const MOCK_STATS = {
  pendingQuotes: 8,
  totalQuotes: 45,
  activeOrders: 12,
  totalOrders: 38,
  totalCustomers: 156,
  monthlyVolume: "245 Tons",
  totalRevenue: "₦28.5M",
};

const MOCK_RECENT_QUOTES = [
  { id: "QT-001", customer: "Adeyemi Farms", feedType: "Poultry", volume: "10 Tons", date: "2024-02-15", status: "pending" },
  { id: "QT-002", customer: "Fish Farm Ltd", feedType: "Fish", volume: "5 Tons", date: "2024-02-14", status: "pending" },
  { id: "QT-003", customer: "Green Pastures", feedType: "Poultry", volume: "25 Tons", date: "2024-02-13", status: "reviewed" },
  { id: "QT-004", customer: "Catfish Coop", feedType: "Fish", volume: "8 Tons", date: "2024-02-12", status: "accepted" },
];

const MOCK_RECENT_ORDERS = [
  { id: "ORD-001", customer: "Adeyemi Farms", feedType: "Poultry", volume: "10 Tons", date: "2024-02-10", status: "processing", amount: "₦1,250,000" },
  { id: "ORD-002", customer: "Fish Farm Ltd", feedType: "Fish", volume: "5 Tons", date: "2024-02-08", status: "ready_for_collection", amount: "₦750,000" },
  { id: "ORD-003", customer: "Green Pastures", feedType: "Both", volume: "25 Tons", date: "2024-02-05", status: "collected", amount: "₦2,850,000" },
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
    ready_for_collection: "Ready",
    collected: "Collected",
  };
  return (
    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${styles[status] || "bg-sand-100 text-sand-600"}`}>
      {labels[status] || status}
    </span>
  );
};

export default function AdminOverview() {
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("mockSession");
    if (session) {
      const { user: sessionUser } = JSON.parse(session);
      setUser(sessionUser);
    }
  }, []);

  const statsCards = [
    { label: "Pending Quotes", value: MOCK_STATS.pendingQuotes, icon: FileText, color: "bg-yellow-50 text-yellow-600", href: "/admin/quotes", change: "+2 this week" },
    { label: "Active Orders", value: MOCK_STATS.activeOrders, icon: ShoppingBag, color: "bg-blue-50 text-blue-600", href: "/admin/orders", change: "4 ready for collection" },
    { label: "Total Customers", value: MOCK_STATS.totalCustomers, icon: Users, color: "bg-green-50 text-green-600", href: "/admin/customers", change: "+12 this month" },
    { label: "Monthly Volume", value: MOCK_STATS.monthlyVolume, icon: Package, color: "bg-purple-50 text-purple-600", href: "/admin/orders", change: "Up 15%" },
    { label: "Total Revenue", value: MOCK_STATS.totalRevenue, icon: TrendingUp, color: "bg-emerald-50 text-emerald-600", href: "/admin/orders", change: "This quarter" },
  ];

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sand-950 mb-1">
          Welcome back, {user?.name?.split(" ")[0] || "Admin"} 👋
        </h1>
        <p className="text-sand-600">Here's what's happening with your business today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
        {statsCards.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5 hover:shadow-card transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <Link href={stat.href} className="text-sand-400 hover:text-primary transition-colors">
                <Eye className="w-4 h-4" />
              </Link>
            </div>
            <p className="text-2xl font-bold text-sand-950">{stat.value}</p>
            <p className="text-sm text-sand-600">{stat.label}</p>
            <p className="text-xs text-sand-400 mt-2">{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Alerts / Important Notices */}
      {MOCK_STATS.pendingQuotes > 0 && (
        <div className="mb-8 p-4 bg-yellow-50 rounded-2xl border border-yellow-100 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600" />
            <p className="text-sm text-yellow-700">
              <span className="font-semibold">{MOCK_STATS.pendingQuotes} quote requests</span> are pending your review.
            </p>
          </div>
          <Link href="/admin/quotes" className="text-sm text-yellow-700 font-semibold hover:text-yellow-800 no-underline flex items-center gap-1">
            Review Now <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Quote Requests */}
        <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
          <div className="p-5 border-b border-sand-100 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sand-950">Recent Quote Requests</h2>
              <p className="text-xs text-sand-500 mt-1">Quote requests from the last 7 days</p>
            </div>
            <Link href="/admin/quotes" className="text-sm text-primary hover:text-primary-dark no-underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-sand-100">
            {MOCK_RECENT_QUOTES.map((quote) => (
              <div key={quote.id} className="p-4 flex items-center justify-between hover:bg-sand-50 transition-colors">
                <div>
                  <p className="font-medium text-sand-950">{quote.customer}</p>
                  <p className="text-sm text-sand-500">{quote.feedType} • {quote.volume} • {quote.date}</p>
                </div>
                {getStatusBadge(quote.status)}
              </div>
            ))}
          </div>
          <div className="p-4 bg-sand-50 border-t border-sand-100">
            <p className="text-sm text-sand-600">
              Total quotes this month: <span className="font-semibold text-sand-950">{MOCK_STATS.totalQuotes}</span>
            </p>
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
          <div className="p-5 border-b border-sand-100 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sand-950">Recent Orders</h2>
              <p className="text-xs text-sand-500 mt-1">Orders needing attention</p>
            </div>
            <Link href="/admin/orders" className="text-sm text-primary hover:text-primary-dark no-underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-sand-100">
            {MOCK_RECENT_ORDERS.map((order) => (
              <div key={order.id} className="p-4 flex items-center justify-between hover:bg-sand-50 transition-colors">
                <div>
                  <p className="font-medium text-sand-950">{order.customer}</p>
                  <p className="text-sm text-sand-500">{order.feedType} • {order.volume} • {order.amount}</p>
                </div>
                {getStatusBadge(order.status)}
              </div>
            ))}
          </div>
          <div className="p-4 bg-sand-50 border-t border-sand-100 flex justify-between">
            <p className="text-sm text-sand-600">
              Active orders: <span className="font-semibold text-sand-950">{MOCK_STATS.activeOrders}</span>
            </p>
            <p className="text-sm text-sand-600">
              Completed: <span className="font-semibold text-sand-950">{MOCK_STATS.totalOrders}</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={fadeUp} className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/admin/quotes" className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5 flex items-center justify-between group hover:border-primary hover:shadow-card transition-all no-underline">
          <div>
            <p className="text-sm text-sand-500">Review</p>
            <p className="font-semibold text-sand-950">Pending Quotes</p>
            {MOCK_STATS.pendingQuotes > 0 && (
              <span className="inline-block mt-1 text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                {MOCK_STATS.pendingQuotes} new
              </span>
            )}
          </div>
          <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center group-hover:bg-yellow-100 transition-colors">
            <FileText className="w-5 h-5 text-yellow-600" />
          </div>
        </Link>

        <Link href="/admin/orders" className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5 flex items-center justify-between group hover:border-primary hover:shadow-card transition-all no-underline">
          <div>
            <p className="text-sm text-sand-500">Update</p>
            <p className="font-semibold text-sand-950">Order Status</p>
          </div>
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <ShoppingBag className="w-5 h-5 text-blue-600" />
          </div>
        </Link>

        <Link href="/admin/settings" className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5 flex items-center justify-between group hover:border-primary hover:shadow-card transition-all no-underline">
          <div>
            <p className="text-sm text-sand-500">Manage</p>
            <p className="font-semibold text-sand-950">Pricing Rules</p>
          </div>
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center group-hover:bg-purple-100 transition-colors">
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
        </Link>

        <Link href="/admin/settings?tab=admins" className="bg-white rounded-2xl border border-sand-100 shadow-soft p-5 flex items-center justify-between group hover:border-primary hover:shadow-card transition-all no-underline">
          <div>
            <p className="text-sm text-sand-500">Add</p>
            <p className="font-semibold text-sand-950">Admin Users</p>
          </div>
          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center group-hover:bg-green-100 transition-colors">
            <Users className="w-5 h-5 text-green-600" />
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}