"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Package, ShieldCheck,
  Clock, Truck, Bird, ChevronRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const slideLeft = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } } };
const slideRight = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } } };

const SPECS = [
  { label: "Pellet Size", value: "2mm" },
  { label: "Feed Type", value: "Grower Mash" },
  { label: "Target Animals", value: "Broilers, Layers & Growers" },
  { label: "Packaging", value: "50kg Bags & 1-Ton Jumbo Bags" },
  { label: "Minimum Order", value: "5 Tons" },
  { label: "Custom Formulation", value: "Available for large volumes" },
];

const BENEFITS = [
  { icon: ShieldCheck, title: "Consistent Quality", desc: "Every batch is produced under strict quality control to ensure your flock gets the same nutrition every order." },
  { icon: Package, title: "Flexible Packaging", desc: "Available in 50kg bags for easy handling or 1-ton jumbo bags for large-scale operations." },
  { icon: Clock, title: "Reliable Supply", desc: "Our pre-order system guarantees your feed is ready when you need it, every month." },
  { icon: Truck, title: "Ex-Factory Pricing", desc: "Buy directly from our facility. No middlemen means lower costs for your farm." },
];

const FAQS = [
  { q: "What animals is this feed suitable for?", a: "Our Poultry Grower Mash is formulated for commercial broilers, layers and growers across all production stages." },
  { q: "Can I get a custom formulation?", a: "Yes. Custom formulations are available for customers with larger monthly requirements. Contact our technical team for details." },
  { q: "Can I collect a sample before ordering?", a: "Absolutely. Prospective customers may collect a sample from our facility for evaluation and testing." },
  { q: "What is the minimum order quantity?", a: "Our minimum order is 5 tons per order, supplied in 50kg bags, 1-ton jumbo bags or a combination of both." },
  { q: "Do you deliver?", a: "All orders are supplied on an ex-factory basis. Customers arrange and pay for transportation from our facility in Makurdi." },
];

export default function PoultryPage() {
  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[65vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <Image src="/img4.png" alt="Poultry Feed" fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-sand-950/90 via-sand-950/65 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            {/* Breadcrumb */}
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors no-underline text-white/60">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/#products" className="hover:text-white transition-colors no-underline text-white/60">Products</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-accent">Poultry Grower Mash</span>
            </motion.div>

            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-primary/80 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 rounded-full mb-5">
              <Bird className="w-3.5 h-3.5" />
              2mm Pellet · Poultry Feed
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Poultry<br />
              <span className="text-accent">Grower Mash</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-lg leading-relaxed mb-8">
              High-performance 2mm pellet feed formulated for consistent weight gain and optimal production in commercial poultry farms.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link href="/quote" className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all shadow-green no-underline">
                Request a Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all no-underline">
                Ask a Question
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── PRODUCT OVERVIEW ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft}>
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Product Overview</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-6">What Makes It Different</h2>
            <p className="text-sand-600 leading-relaxed mb-4">
              Our Poultry Grower Mash is manufactured at our Makurdi facility using carefully selected raw materials and precise formulation processes. It's designed for commercial-scale poultry operations that demand consistency and performance.
            </p>
            <p className="text-sand-600 leading-relaxed mb-8">
              The 2mm pellet size ensures optimal feed intake for broilers, layers and growers at every stage — reducing waste and improving feed conversion ratios across your flock.
            </p>

            {/* Spec table */}
            <div className="bg-sand-100 rounded-2xl overflow-hidden border border-sand-100 mb-8">
              {SPECS.map((s, i) => (
                <div key={s.label} className={`flex items-center justify-between px-6 py-3.5 ${i % 2 === 0 ? "bg-white" : "bg-sand-50"}`}>
                  <span className="text-sm font-semibold text-sand-950">{s.label}</span>
                  <span className="text-sm text-sand-600">{s.value}</span>
                </div>
              ))}
            </div>

            <Link href="/quote" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline">
              Order Now <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Images */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight} className="relative h-[500px]">
            <div className="absolute top-0 right-0 w-72 h-80 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img9.png" alt="Poultry farm" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-56 h-60 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img5.png" alt="Chicken with feed bag" fill className="object-cover" />
            </div>
            {/* Feed bag floating */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute bottom-20 right-4 w-32 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-sand-50"
            >
              <Image src="/bulkfeedsack1.jpeg" alt="Poultry feed bag" fill className="object-cover" />
            </motion.div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute top-8 left-4 bg-white rounded-2xl shadow-card px-5 py-4"
            >
              <p className="text-sand-950 font-bold text-sm m-0">MOQ: 5 Tons</p>
              <p className="text-sand-600 text-xs m-0">50kg or jumbo bags</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="bg-sand-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Buy From Us</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-4">Built for Commercial Farms</h2>
            <p className="text-sand-600 max-w-xl mx-auto">Everything about how we manufacture and sell is designed around the needs of serious poultry operators.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 gap-6">
            {BENEFITS.map((b) => (
              <motion.div key={b.title} variants={fadeUp} className="flex gap-5 p-7 bg-white rounded-2xl border border-sand-100 shadow-soft group hover:border-primary hover:shadow-card transition-all">
                <div className="w-12 h-12 bg-primary-50 group-hover:bg-primary rounded-2xl flex items-center justify-center shrink-0 transition-colors">
                  <b.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-bold text-sand-950 mb-2">{b.title}</h4>
                  <p className="text-sand-600 leading-relaxed text-sm">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── IMAGE STRIP ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-3 gap-4">
          {["/img4.png", "/img8.png", "/img9.png"].map((src, i) => (
            <motion.div key={i} variants={fadeUp} className="relative h-52 rounded-2xl overflow-hidden shadow-soft group">
              <Image src={src} alt="Poultry" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-sand-100">
        <div className="max-w-4xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">FAQ</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-4">Common Questions</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="space-y-4">
            {FAQS.map((faq) => (
              <motion.div key={faq.q} variants={fadeUp} className="bg-white rounded-2xl p-6 border border-sand-100 shadow-soft">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sand-950 mb-2">{faq.q}</p>
                    <p className="text-sand-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/img9.png" alt="Poultry" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary-dark/90" />
        </div>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">Ready to Order?</p>
          <h2 className="text-4xl font-bold text-white mb-6">Get Your Poultry Feed Quote Today</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-10 text-lg">
            Tell us your monthly volume and packaging preference. We'll respond within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-sand-950 font-bold rounded-xl transition-all no-underline">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl transition-all no-underline backdrop-blur-sm">
              Talk to Sales
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}