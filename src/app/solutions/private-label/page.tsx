// app/private-label/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Package, Brush,
  Palette, Truck, ChevronRight, ShieldCheck,
  Clock, Users, TrendingUp
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const slideLeft = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const slideRight = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

const BENEFITS = [
  { icon: Package, title: "No Mill Investment", desc: "Launch your own feed brand without spending hundreds of millions on a feed manufacturing facility." },
  { icon: Brush, title: "Your Brand Identity", desc: "We package feed with your logo, brand name, and custom bag design — you own the brand completely." },
  { icon: ShieldCheck, title: "Quality Guaranteed", desc: "All feed is produced under strict quality control at our Makurdi facility before it wears your brand." },
  { icon: Clock, title: "Fast Turnaround", desc: "Minimum production run of 5 tons with predictable scheduling for repeat monthly supply." },
];

const PROCESS = [
  { step: "01", title: "Initial Consultation", desc: "Tell us about your brand vision and target market. We'll discuss product options and packaging requirements." },
  { step: "02", title: "Quote & Agreement", desc: "Receive ex-factory pricing for your private label run. Sign a manufacturing agreement that protects your brand." },
  { step: "03", title: "Brand Design", desc: "Submit your logo, brand name, and bag design. Our team ensures artwork is production-ready." },
  { step: "04", title: "Deposit & Production", desc: "50% deposit secures raw materials and production capacity. Manufacturing begins on your scheduled date." },
  { step: "05", title: "Quality Inspection", desc: "Inspect your branded feed at our facility before final payment and collection." },
  { step: "06", title: "Collection & Scale", desc: "Collect your branded feed from Makurdi. Re-order monthly as your brand grows." },
];

const PRODUCTS_AVAILABLE = [
  { label: "Poultry Grower Mash", desc: "2mm pellet for commercial growers & layers", icon: Package },
  { label: "Floating Fish Feed", desc: "3mm feed for catfish & tilapia", icon: Package },
];

export default function PrivateLabelPage() {
  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[55vh] min-h-110 flex items-center">
        <div className="absolute inset-0">
          <Image src="/img6.png" alt="Private Label Feed" fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-linear-to-r from-sand-950/92 via-sand-950/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors no-underline text-white/60">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-accent">Private Label</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Launch Your Own<br />
              <span className="text-accent">Feed Brand</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-xl leading-relaxed mb-8">
              You have the market. We have the manufacturing facility. We produce and package feed under your brand name — you own the brand.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link href="/quote" className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all shadow-green no-underline">
                Start Your Brand <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all no-underline">
                Talk to Private Label Team
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <motion.section
        initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}
        className="bg-primary"
      >
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "5 Tons", label: "Minimum Run" },
              { value: "2", label: "Product Lines" },
              { value: "100%", label: "Your Brand" },
              { value: "24hrs", label: "Quote Turnaround" },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="text-center">
                <p className="text-3xl font-bold text-white">{s.value}</p>
                <p className="text-primary-light text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── OVERVIEW ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft}>
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Private Label</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-6">You Own the Brand. We Handle Production.</h2>
            <p className="text-sand-600 leading-relaxed mb-4">
              You don't need to invest hundreds of millions of Naira in a feed mill. We manufacture high-quality poultry and fish feed, then package it under your brand name with your logo and bag design.
            </p>
            <p className="text-sand-600 leading-relaxed mb-8">
              You focus on sales, marketing, and distribution. We focus on manufacturing. It's a partnership that lets you build a valuable feed brand without the massive capital expenditure.
            </p>
            <div className="flex flex-col gap-3 mb-8">
              {[
                "No feed mill investment required",
                "Full quality control by our team",
                "Flexible packaging options",
                "Repeat monthly production available",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sand-700">{point}</span>
                </div>
              ))}
            </div>
            <Link href="/quote" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline">
              Request Private Label Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight} className="relative h-125">
            <div className="absolute top-0 right-0 w-72 h-80 rounded-3xl overflow-hidden shadow-card">
              <Image src="/bulkfeedsack1.jpeg" alt="Custom feed bag" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-56 h-60 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img5.png" alt="Farmers" fill className="object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute bottom-20 right-4 bg-white rounded-2xl shadow-card px-5 py-4"
            >
              <p className="text-sand-950 font-bold text-sm m-0">Your Logo</p>
              <p className="text-sand-600 text-xs m-0">Your Brand Name</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute top-8 left-4 bg-accent rounded-2xl px-5 py-4 shadow-green"
            >
              <p className="text-sand-950 font-bold text-sm m-0">MOQ: 5 Tons</p>
              <p className="text-sand-800 text-xs m-0">Get started today</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="bg-sand-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Choose Private Label</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-4">Build Your Feed Empire</h2>
            <p className="text-sand-600 max-w-xl mx-auto">Launching a feed brand has never been this accessible.</p>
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

      {/* ── PRODUCTS AVAILABLE ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">What You Can Launch</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">Available Products</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-6">
          {PRODUCTS_AVAILABLE.map((p) => (
            <motion.div key={p.label} variants={fadeUp} className="bg-white rounded-2xl p-8 border border-sand-100 shadow-soft text-center group hover:border-primary transition-all">
              <div className="w-16 h-16 bg-primary-50 group-hover:bg-primary rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors">
                <p.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-sand-950 mb-2">{p.label}</h3>
              <p className="text-sand-600 text-sm">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-3">How It Works</p>
            <h2 className="text-4xl font-bold text-white mb-4">From Concept to Collection</h2>
            <p className="text-white/60 max-w-xl mx-auto">Six simple steps to launch your own feed brand.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS.map((p) => (
              <motion.div key={p.step} variants={fadeUp} className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition-colors">
                <span className="text-4xl font-bold text-white/20 block mb-3">{p.step}</span>
                <h4 className="text-white font-bold text-lg mb-2">{p.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/img2.png" alt="Factory" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary-dark/90" />
        </div>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">Ready to Launch?</p>
          <h2 className="text-4xl font-bold text-white mb-6">Start Your Private Label Feed Brand Today</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-10 text-lg">
            Minimum run: 5 tons. Tell us your requirements and we'll send you a quote within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-sand-950 font-bold rounded-xl transition-all no-underline">
              Request Private Label Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl transition-all no-underline backdrop-blur-sm">
              Contact Private Label Team
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}