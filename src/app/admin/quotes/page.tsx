// app/admin/quotes/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Eye, CheckCircle, XCircle, Clock, Search, Filter } from "lucide-react";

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
  { id: "QT-001", customer: "Adeyemi Farms", contact: "john@adeyemifarms.com", feedType: "Poultry", volume: "10 Tons", packaging: "50kg Bags", inquiryType: "bulk", date: "2024-02-15", status: "pending", notes: "Need before end of month" },
  { id: "QT-002", customer: "Fish Farm Ltd", contact: "info@fishfarm.com", feedType: "Fish", volume: "5 Tons", packaging: "Jumbo Bags", inquiryType: "bulk", date: "2024-02-14", status: "pending", notes: "" },
  { id: "QT-003", customer: "Green Pastures", contact: "contact@greenpastures.com", feedType: "Both", volume: "25 Tons", packaging: "Mixed", inquiryType: "bulk", date: "2024-02-13", status: "reviewed", notes: "Requested pricing" },
  { id: "QT-004", customer: "Catfish Coop", contact: "info@catfishcoop.com", feedType: "Fish", volume: "8 Tons", packaging: "50kg Bags", inquiryType: "private-label", date: "2024-02-12", status: "accepted", notes: "Has logo attached" },
  { id: "QT-005", customer: "Heritage Farms", contact: "admin@heritagefarms.com", feedType: "Poultry", volume: "15 Tons", packaging: "50kg Bags", inquiryType: "private-label", date: "2024-02-11", status: "declined", notes: "Pricing too high" },
];

const getStatusConfig = (status: string) => {
  const config: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
    pending: { label: "Pending", icon: <Clock className="w-4 h-4" />, color: "bg-yellow-50 text-yellow-700" },
    reviewed: { label: "Reviewed", icon: <Eye className="w-4 h-4" />, color: "bg-blue-50 text-blue-700" },
    accepted: { label: "Accepted", icon: <CheckCircle className="w-4 h-4" />, color: "bg-green-50 text-green-700" },
    declined: { label: "Declined", icon: <XCircle className="w-4 h-4" />, color: "bg-red-50 text-red-700" },
  };
  return config[status];
};

export default function AdminQuotesPage() {
  const [filter, setFilter] = useState("all");
  const [selectedQuote, setSelectedQuote] = useState<typeof MOCK_QUOTES[0] | null>(null);
  const [price, setPrice] = useState("");
  const [notes, setNotes] = useState("");

  const filteredQuotes = MOCK_QUOTES.filter(q => filter === "all" ? true : q.status === filter);
  const pendingCount = MOCK_QUOTES.filter(q => q.status === "pending").length;

  const handleStatusUpdate = (status: string) => {
    console.log(`Updating quote ${selectedQuote?.id} to ${status} with price: ${price}, notes: ${notes}`);
    alert(`Quote ${selectedQuote?.id} updated to ${status}`);
    setSelectedQuote(null);
    setPrice("");
    setNotes("");
  };

  return (
    <motion.div initial="hidden" animate="show" variants={stagger}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sand-950 mb-2">Quote Requests</h1>
        <p className="text-sand-600">Review, price, and manage incoming quote requests.</p>
      </div>

      {/* Stats */}
      {pendingCount > 0 && (
        <div className="mb-6 p-4 bg-yellow-50 rounded-2xl border border-yellow-100 flex items-center gap-3">
          <Clock className="w-5 h-5 text-yellow-600" />
          <p className="text-sm text-yellow-700">
            {pendingCount} quote{pendingCount !== 1 ? "s" : ""} pending review.
          </p>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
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
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-400" />
          <input
            type="text"
            placeholder="Search quotes..."
            className="pl-9 pr-4 py-2 rounded-xl border border-sand-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Quotes List */}
      <div className="space-y-4">
        {filteredQuotes.map((quote) => {
          const statusConfig = getStatusConfig(quote.status);
          return (
            <motion.div key={quote.id} variants={fadeUp} className="bg-white rounded-2xl border border-sand-100 shadow-soft overflow-hidden">
              <div className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-sand-950">{quote.customer}</h3>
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
                    {selectedQuote?.id === quote.id ? "Close" : "Review"} <Eye className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-4 text-sm">
                  <div><span className="text-sand-500">Feed:</span> <span className="font-medium text-sand-800">{quote.feedType}</span></div>
                  <div><span className="text-sand-500">Volume:</span> <span className="font-medium text-sand-800">{quote.volume}</span></div>
                  <div><span className="text-sand-500">Packaging:</span> <span className="font-medium text-sand-800">{quote.packaging}</span></div>
                  <div><span className="text-sand-500">Type:</span> <span className="font-medium text-sand-800 capitalize">{quote.inquiryType}</span></div>
                </div>

                {selectedQuote?.id === quote.id && (
                  <div className="mt-5 pt-5 border-t border-sand-100">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-sand-950 mb-3">Customer Details</h4>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-sand-500">Contact:</span> {quote.contact}</p>
                          <p><span className="text-sand-500">Notes:</span> {quote.notes || "—"}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-sand-950 mb-3">Quote Pricing</h4>
                        <div className="space-y-3">
                          <input
                            type="text"
                            placeholder="Enter price (e.g., ₦1,250,000)"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border border-sand-300 text-sm focus:outline-none focus:border-primary"
                          />
                          <textarea
                            placeholder="Internal notes (not visible to customer)"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={2}
                            className="w-full px-4 py-2 rounded-xl border border-sand-300 text-sm focus:outline-none focus:border-primary resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => handleStatusUpdate("accepted")}
                        disabled={!price}
                        className="px-5 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all text-sm cursor-pointer"
                      >
                        <CheckCircle className="w-4 h-4 inline mr-2" />
                        Accept & Send Quote
                      </button>
                      <button
                        onClick={() => handleStatusUpdate("declined")}
                        className="px-5 py-2.5 border border-red-300 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all text-sm cursor-pointer"
                      >
                        <XCircle className="w-4 h-4 inline mr-2" />
                        Decline Quote
                      </button>
                      <button
                        onClick={() => handleStatusUpdate("reviewed")}
                        className="px-5 py-2.5 border border-blue-300 text-blue-600 hover:bg-blue-50 font-semibold rounded-xl transition-all text-sm cursor-pointer"
                      >
                        <Eye className="w-4 h-4 inline mr-2" />
                        Mark as Reviewed
                      </button>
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