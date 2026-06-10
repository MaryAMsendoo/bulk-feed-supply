// app/faq/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, ChevronDown, Search, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const FAQS = [
  // Company & Location
  {
    category: "Company & Location",
    q: "Where is your factory located?",
    a: "Our production facility is located at Industrial Layout, Naka Road, Makurdi, Benue State, Nigeria. Customers are welcome to visit by appointment."
  },
  {
    category: "Company & Location",
    q: "Do you manufacture your own feed?",
    a: "Yes. We operate a full feed manufacturing facility and produce feed according to agreed production schedules and quality standards."
  },
  {
    category: "Company & Location",
    q: "Who are your typical customers?",
    a: "Our customers include commercial poultry farms, fish farmers, farmer cooperatives, feed distributors, agro-dealers, NGOs, agricultural projects, government programmes, and private-label feed brands."
  },
  // Ordering & Pricing
  {
    category: "Ordering & Pricing",
    q: "What is your minimum order quantity?",
    a: "Our minimum order quantity is 5 tons per order. This may be supplied in 50kg bags, 1-ton jumbo bags, or a combination of both."
  },
  {
    category: "Ordering & Pricing",
    q: "Do you sell individual bags?",
    a: "No. We are a bulk manufacturer and do not sell single bags or small retail quantities. Minimum order is 5 tons."
  },
  {
    category: "Ordering & Pricing",
    q: "How do I get a price?",
    a: "Simply submit a quote request through our website or contact our sales team. We normally respond within 24 hours with ex-factory pricing."
  },
  {
    category: "Ordering & Pricing",
    q: "Why are your prices competitive?",
    a: "Our manufacturing model is built for efficiency. We operate on a bulk, pre-order basis and sell directly from our factory, reducing unnecessary distribution and inventory costs."
  },
  {
    category: "Ordering & Pricing",
    q: "Do your prices change?",
    a: "Feed prices are influenced by raw material costs. Current prices are quoted at the time of enquiry. Fixed-price supply agreements may be available for qualifying customers."
  },
  // Production & Quality
  {
    category: "Production & Quality",
    q: "What feed products do you currently manufacture?",
    a: "We currently produce Poultry Grower Mash (2mm Pellet) and Floating Fish Feed (3mm). Additional formulations may be available for larger-volume customers."
  },
  {
    category: "Production & Quality",
    q: "Can you produce custom feed formulations?",
    a: "Yes. Custom formulations can be developed for customers with larger monthly requirements. Please contact our technical team for details."
  },
  {
    category: "Production & Quality",
    q: "Can I request feed under my own brand?",
    a: "Yes. We provide private-label manufacturing services. We can package feed using your brand name, logo, bag design, and product identity. You focus on marketing and distribution while we handle production."
  },
  {
    category: "Production & Quality",
    q: "What is the minimum order for private-label production?",
    a: "The minimum production run for private-label feed is 5 tons."
  },
  {
    category: "Production & Quality",
    q: "Can I receive a sample before ordering?",
    a: "Yes. Prospective customers may collect a sample from our facility for evaluation and testing. Please contact us to arrange collection."
  },
  {
    category: "Production & Quality",
    q: "Do you carry out quality control?",
    a: "Yes. All feed is produced under established production and quality-control procedures to ensure consistency and reliability."
  },
  // Collection & Logistics
  {
    category: "Collection & Logistics",
    q: "Do you deliver feed?",
    a: "No. All orders are supplied on an ex-factory basis. Customers arrange and pay for transportation from our facility in Makurdi."
  },
  {
    category: "Collection & Logistics",
    q: "Why don't you deliver?",
    a: "Our business model focuses on manufacturing efficiency. By keeping transportation separate from production, we help customers maintain greater control over logistics while reducing overall procurement costs."
  },
  {
    category: "Collection & Logistics",
    q: "What if I don't have a truck?",
    a: "Our team may recommend independent transport providers operating around the factory area. Any transport agreement is between the customer and the transport provider."
  },
  {
    category: "Collection & Logistics",
    q: "Can I inspect my order before collection?",
    a: "Yes. Customers are encouraged to inspect their order before loading and final payment. Transparency is an important part of our operating model."
  },
  // Payment & Guarantees
  {
    category: "Payment & Guarantees",
    q: "How do I place an order?",
    a: "The process is simple: 1. Request a quote. 2. Receive pricing and production schedule. 3. Pay the agreed deposit. 4. Production begins. 5. Inspect and collect your order. 6. Pay the remaining balance before loading."
  },
  {
    category: "Payment & Guarantees",
    q: "What deposit is required?",
    a: "Most orders require a 50% deposit to secure raw materials and production capacity."
  },
  {
    category: "Payment & Guarantees",
    q: "What is your delivery commitment guarantee?",
    a: "We offer a 120% refund of deposit if we fail to meet the agreed collection date. This is our commitment to reliability."
  }
];

const CATEGORIES = ["All", "Company & Location", "Ordering & Pricing", "Production & Quality", "Collection & Logistics", "Payment & Guarantees"];

export default function FAQPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFAQS = FAQS.filter((faq) => {
    const matchesSearch = faq.q.toLowerCase().includes(search.toLowerCase()) || faq.a.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[45vh] min-h-90 flex items-center">
        <div className="absolute inset-0">
          <Image src="/img2.png" alt="FAQ" fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-linear-to-r from-sand-950/92 via-sand-950/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors no-underline text-white/60">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-accent">FAQ</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Frequently Asked<br />
              <span className="text-accent">Questions</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-xl leading-relaxed">
              Everything you need to know about ordering, pricing, production, and working with us.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── SEARCH & FILTERS ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto">
          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sand-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-sand-200 bg-white text-sand-800 placeholder-sand-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-primary text-white"
                    : "bg-white text-sand-600 hover:bg-sand-100 border border-sand-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            {filteredFAQS.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-sand-100">
                <p className="text-sand-600">No questions found. Try a different search term.</p>
              </div>
            ) : (
              filteredFAQS.map((faq, idx) => (
                <motion.div key={idx} variants={fadeUp} className="mb-4">
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 bg-white rounded-2xl border border-sand-100 hover:border-primary transition-all text-left cursor-pointer"
                  >
                    <span className="font-semibold text-sand-800 pr-4">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-sand-500 shrink-0 transition-transform ${openIndex === idx ? "rotate-180" : ""}`} />
                  </button>
                  {openIndex === idx && (
                    <div className="mt-2 p-5 bg-sand-50 rounded-2xl border-l-4 border-primary mx-4">
                      <p className="text-sand-600 leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-primary">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
          <p className="text-primary-light mb-8 max-w-lg mx-auto">
            Our team is ready to help you with any questions about ordering, pricing, or becoming a distributor.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-sand-950 font-bold rounded-xl transition-all no-underline">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl transition-all no-underline backdrop-blur-sm">
              Request a Quote
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}