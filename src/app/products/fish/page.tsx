"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Package, ShieldCheck,
  Clock, Truck, Fish, ChevronRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const slideLeft = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } } };
const slideRight = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } } };

const SPECS = [
  { label: "Pellet Size", value: "3mm" },
  { label: "Feed Type", value: "Floating Feed" },
  { label: "Target Animals", value: "Catfish & Tilapia" },
  { label: "Packaging", value: "50kg Bags & 1-Ton Jumbo Bags" },
  { label: "Minimum Order", value: "5 Tons" },
  { label: "Custom Formulation", value: "Available for large volumes" },
];

const BENEFITS = [
  { icon: ShieldCheck, title: "Floating Formula", desc: "Our 3mm pellets float on water, making it easy to monitor feed consumption and reduce waste in your ponds." },
  { icon: Package, title: "Flexible Packaging", desc: "Available in 50kg bags for easy handling or 1-ton jumbo bags for large-scale fish farming operations." },
  { icon: Clock, title: "Consistent Supply", desc: "Pre-order system ensures your fish feed is ready on schedule every month without interruption." },
  { icon: Truck, title: "Ex-Factory Pricing", desc: "Direct from our facility to your farm. No middlemen markup means better margins for you." },
];

const FAQS = [
  { q: "What fish species is this feed suitable for?", a: "Our Floating Fish Feed is specifically formulated for catfish and tilapia — the two most commercially farmed fish species in Nigeria." },
  { q: "Why is floating feed better?", a: "Floating feed allows farmers to visually monitor how much fish are eating, reduce feed wastage, and adjust feeding rates for better feed conversion ratios." },
  { q: "Can I get a custom formulation?", a: "Yes. Custom formulations are available for customers with larger monthly requirements. Contact our technical team for details." },
  { q: "Can I collect a sample before ordering?", a: "Yes. Prospective customers may collect a sample from our facility for evaluation and testing before placing an order." },
  { q: "What is the minimum order quantity?", a: "Our minimum order is 5 tons per order, supplied in 50kg bags, 1-ton jumbo bags or a combination of both." },
];

export default function FishPage() {
  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[65vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <Image src="/img7.png" alt="Fish Feed" fill className="object-cover object-center" priority />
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
              <span className="text-accent">Floating Fish Feed</span>
            </motion.div>

            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-primary/80 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 rounded-full mb-5">
              <Fish className="w-3.5 h-3.5" />
              3mm Floating · Fish Feed
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Floating<br />
              <span className="text-accent">Fish Feed</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-lg leading-relaxed mb-8">
              3mm floating pellets formulated for maximum feed conversion and rapid growth in commercial catfish and tilapia farming.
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
            <h2 className="text-4xl font-bold text-sand-950 mb-6">Engineered for Aquaculture</h2>
            <p className="text-sand-600 leading-relaxed mb-4">
              Our Floating Fish Feed is manufactured at our Makurdi facility with a precise 3mm pellet size that floats on water surface — allowing you to monitor fish feeding activity and minimize waste.
            </p>
            <p className="text-sand-600 leading-relaxed mb-8">
              Formulated specifically for the Nigerian aquaculture market, it delivers the protein and energy levels needed for rapid growth in catfish and tilapia operations of all scales.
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
              <Image src="/img8.png" alt="Fish feed close up" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-56 h-60 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img7.png" alt="Feed pellets" fill className="object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute bottom-20 right-4 w-32 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-sand-50"
            >
              <Image src="/bulkfeedsack2.jpeg" alt="Fish feed bag" fill className="object-cover" />
            </motion.div>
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
            <h2 className="text-4xl font-bold text-sand-950 mb-4">Built for Fish Farmers</h2>
            <p className="text-sand-600 max-w-xl mx-auto">Designed for the specific demands of commercial catfish and tilapia operations across Nigeria.</p>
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
          {["/img7.png", "/img8.png", "/img2.png"].map((src, i) => (
            <motion.div key={i} variants={fadeUp} className="relative h-52 rounded-2xl overflow-hidden shadow-soft group">
              <Image src={src} alt="Fish feed" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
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
          <Image src="/img7.png" alt="Fish feed" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary-dark/90" />
        </div>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">Ready to Order?</p>
          <h2 className="text-4xl font-bold text-white mb-6">Get Your Fish Feed Quote Today</h2>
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