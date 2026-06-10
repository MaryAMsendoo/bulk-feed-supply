// app/(main)/dashboard/quotes/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Eye, ArrowRight, CheckCircle, XCircle, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// Mock quotes data
const MOCK_QUOTES = [
  { id: "QT-001", date: "2024-01-15", feedType: "Poultry Grower Mash", volume: "10 Tons", packaging: "50kg Bags", status: "accepted", price: "₦1,250,000", reviewedAt: "2024-01-16" },
  { id: "QT-002", date: "2024-02-01", feedType: "Floating Fish Feed", volume: "5 Tons", packaging: "Jumbo Bags", status: "pending", price: null, reviewedAt: null },
  { id: "QT-003", date: "2024-01-20", feedType: "Both Products", volume: "25 Tons", packaging: "Mixed", status: "reviewed", price: "₦2,850,000", reviewedAt: "2024-01-22" },
  { id: "QT-004", date: "2024-01-05", feedType: "Poultry Grower Mash", volume: "15 Tons", packaging: "50kg Bags", status: "declined", price: null, reviewedAt: "2024-01-07" },
  { id: "QT-005", date: "2024-02-10", feedType: "Floating Fish Feed", volume: "8 Tons", packaging: "50kg Bags", status: "reviewed", price: "₦1,100,000", reviewedAt: "2024-02-12" },
];

const getStatusConfig = (status: string) => {
  const config: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
    pending: { label: "Pending Review", icon: <Clock className="w-4 h-4" />, color: "bg-yellow-50 text-yellow-700" },
    reviewed: { label: "Reviewed - Awaiting Your Action", icon: <Eye className="w-4 h-4" />, color: "bg-blue-50 text-blue-700" },
    accepted: { label: "Accepted - Order Confirmed", icon: <CheckCircle className="w-4 h-4" />, color: "bg-green-50 text-green-700" },
    declined: { label: "Declined", icon: <XCircle className="w-4 h-4" />, color: "bg-red-50 text-red-700" },
  };
  return config[status] || config.pending;
};

export default function QuotesPage() {
  const [filter, setFilter] = useState("all");
  const [selectedQuote, setSelectedQuote] = useState<typeof MOCK_QUOTES[0] | null>(null);

  const filteredQuotes = MOCK_QUOTES.filter(q => filter === "all" ? true : q.status === filter);

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      <motion.div variants={fadeUp} className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-sand-950 mb-2">My Quotes</h1>
          <p className="text-sand-600">Track all your quote requests and their status.</p>
        </div>
        <Link
          href="/dashboard/new-quote"
          className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline text-sm"
        >
          + New Quote Request
        </Link>
      </motion.div>

      {/* Filters */}
      <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-6">
        {["all", "pending", "reviewed", "accepted", "declined"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              filter === f
                ? "bg-primary text-white"
                : "bg-white text-sand-600 hover:bg-sand-100 border border-sand-200"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* Quotes List */}
      <motion.div variants={stagger} className="space-y-4">
        {filteredQuotes.length === 0 ? (
          <div className="bg-white rounded-2xl border border-sand-100 p-12 text-center">
            <FileText className="w-12 h-12 text-sand-400 mx-auto mb-4" />
            <p className="text-sand-600">No quotes found in this category.</p>
          </div>
        ) : (
          filteredQuotes.map((quote) => {
            const statusConfig = getStatusConfig(quote.status);
            return (
              <motion.div key={quote.id} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-sand-950">{quote.feedType}</h3>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${statusConfig.color}`}>
                          {statusConfig.icon}
                          {statusConfig.label}
                        </span>
                      </div>
                      <p className="text-sm text-sand-500">Quote #{quote.id} • {quote.date}</p>
                    </div>
                    <button
                      onClick={() => setSelectedQuote(selectedQuote?.id === quote.id ? null : quote)}
                      className="text-primary hover:text-primary-dark text-sm font-medium flex items-center gap-1"
                    >
                      {selectedQuote?.id === quote.id ? "Hide Details" : "View Details"} <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-sand-500">Volume:</span>
                      <span className="ml-2 font-medium text-sand-800">{quote.volume}</span>
                    </div>
                    <div>
                      <span className="text-sand-500">Packaging:</span>
                      <span className="ml-2 font-medium text-sand-800">{quote.packaging}</span>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedQuote?.id === quote.id && (
                    <div className="mt-5 pt-5 border-t border-sand-100">
                      <div className="grid sm:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-sand-500">Quote Date</p>
                          <p className="text-sm font-medium text-sand-800">{quote.date}</p>
                        </div>
                        <div>
                          <p className="text-xs text-sand-500">Reviewed Date</p>
                          <p className="text-sm font-medium text-sand-800">{quote.reviewedAt || "—"}</p>
                        </div>
                        <div>
                          <p className="text-xs text-sand-500">Total Amount</p>
                          <p className="text-sm font-bold text-primary">{quote.price || "Pending"}</p>
                        </div>
                      </div>
                      
                      {quote.status === "reviewed" && (
                        <div className="flex gap-3 mt-4">
                          <button className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all text-sm cursor-pointer">
                            Accept & Confirm Order
                          </button>
                          <button className="px-5 py-2.5 border border-red-300 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all text-sm cursor-pointer">
                            Decline Quote
                          </button>
                        </div>
                      )}
                      
                      {quote.status === "accepted" && (
                        <div className="mt-4 p-3 bg-green-50 rounded-xl">
                          <p className="text-sm text-green-700">✓ This quote has been accepted. Your order is being processed.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </motion.div>
    </motion.div>
  );
}