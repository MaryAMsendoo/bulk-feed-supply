"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Package, Truck, Tag, Users,
  Factory, ShieldCheck, Clock, Star,
  Fish, Bird, Store, Building2, Tractor, HandshakeIcon, Play,
} from "lucide-react";

/* ── Animation variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const slideRight = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

/* ── Data ── */
const STATS = [
  { value: "5 Tons", label: "Minimum Order" },
  { value: "120%", label: "Delivery Guarantee" },
  { value: "2", label: "Product Lines" },
  { value: "24hrs", label: "Quote Turnaround" },
];

const WAYS = [
  {
    step: "01", title: "Buy in Bulk", icon: Package, href: "/bulk-purchase", cta: "Learn More",
    desc: "Purchase directly from our factory and significantly reduce your procurement costs with ex-factory pricing.",
  },
  {
    step: "02", title: "Become a Distributor", icon: Truck, href: "/distributor", cta: "Apply Now",
    desc: "Build a profitable feed distribution business in your local market with factory-direct pricing and full support.",
  },
  {
    step: "03", title: "Launch Your Feed Brand", icon: Tag, href: "/private-label", cta: "Get Started",
    desc: "We manufacture and package feed under your brand name. You own the brand, we handle production.",
  },
];

const WHY_US = [
  { icon: Factory, title: "Industrial Production", desc: "Full-scale manufacturing facility built for reliable, high-volume monthly supply." },
  { icon: ShieldCheck, title: "120% Delivery Guarantee", desc: "We refund 120% of your deposit if we fail to meet the agreed collection date." },
  { icon: Tag, title: "Ex-Factory Pricing", desc: "Buy directly from the source. No middlemen, no inflated markups." },
  { icon: Users, title: "Distributor-Friendly", desc: "Designed for resellers, agro-dealers and feed marketers who need consistent supply." },
  { icon: Star, title: "Private Label Ready", desc: "Launch your own feed brand without investing millions in a feed mill." },
  { icon: Clock, title: "Pre-Order System", desc: "Predictable scheduling keeps your supply reliable and our pricing competitive." },
];

const STEPS = [
  { n: "01", label: "Request a Quote" },
  { n: "02", label: "Receive Ex-Factory Pricing" },
  { n: "03", label: "Pay Deposit" },
  { n: "04", label: "Production Begins" },
  { n: "05", label: "Quality Inspection" },
  { n: "06", label: "Collection from Factory" },
  { n: "07", label: "Repeat Monthly Supply" },
];

const WHO = [
  { icon: Bird, label: "Commercial Poultry Farms" },
  { icon: Fish, label: "Fish Farmers" },
  { icon: Users, label: "Farmer Cooperatives" },
  { icon: Store, label: "Agro Dealers" },
  { icon: Truck, label: "Feed Distributors" },
  { icon: Tag, label: "Feed Entrepreneurs" },
  { icon: Building2, label: "Agricultural Projects" },
  { icon: Tractor, label: "NGOs & Govt. Programmes" },
];

export default function HomePage() {
  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/bgImage.jfif"
            alt="Bulk Feed Supply"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-sand-950/90 via-sand-950/70 to-sand-950/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <motion.div variants={stagger} initial="hidden" animate="show">

              <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-[1.3] tracking-tight mb-6">
                Quality Feed.<br />
                Healthy Stock.<br />
                <span className="text-accent">Better Returns.</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
                Manufacturing poultry and fish feed for commercial farms, distributors, and private-label brands across Nigeria.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-10">
                <Link href="/quote" className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all shadow-green no-underline">
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/about" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all no-underline">
                  <Play className="w-4 h-4 fill-white" /> Our Story
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-6">
                {["Ex-Factory Pricing", "MOQ: 5 Tons", "Private Label Available"].map((badge) => (
                  <div key={badge} className="flex items-center gap-2 text-white/75 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary-light" />
                    {badge}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — floating image cards */}
            <motion.div variants={fadeIn} initial="hidden" animate="show" className="hidden lg:block relative h-130">
              {/* Main large image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute top-0 right-0 w-72 h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <Image src="/img9.png" alt="Poultry farm" fill className="object-cover" />
              </motion.div>

              {/* Second image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-0 left-0 w-60 h-64 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <Image src="/img7.png" alt="Feed pellets" fill className="object-cover" />
              </motion.div>

              {/* Third small image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="absolute bottom-16 right-4 w-44 h-44 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <Image src="/img3.png" alt="Feed mill" fill className="object-cover" />
              </motion.div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute top-20 left-0 bg-white rounded-2xl shadow-card px-5 py-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sand-950 font-bold text-sm m-0">120% Guarantee</p>
                  <p className="text-sand-600 text-xs m-0">On every delivery</p>
                </div>
              </motion.div>

              {/* Floating MOQ card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="absolute top-52 right-0 bg-accent rounded-2xl shadow-card px-5 py-4"
              >
                <p className="text-sand-950 font-bold text-sm m-0">MOQ: 5 Tons</p>
                <p className="text-sand-800 text-xs m-0">50kg or jumbo bags</p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-0.5 h-8 bg-linear-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger}
        className="bg-primary"
      >
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="text-center">
                <p className="text-3xl font-bold text-white">{s.value}</p>
                <p className="text-primary-light text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Products</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">What We Manufacture</h2>
          <p className="text-sand-600 max-w-xl mx-auto">Two high-performance feed lines produced at our Makurdi facility.</p>
        </motion.div>

        {/* Poultry — image left, text right */}
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <motion.div variants={slideLeft} className="relative h-96 rounded-3xl overflow-hidden shadow-card">
            <Image src="/img8.png" alt="Poultry feed" fill className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-sand-950/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                <Bird className="w-4 h-4 text-primary" />
                <span className="text-sand-950 text-sm font-semibold">Poultry Grower Mash</span>
              </div>
            </div>
            {/* Floating feed bag */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute top-6 right-6 w-24 h-32 rounded-2xl overflow-hidden shadow-xl border-2 border-white/30"
            >
              <Image src="/bulkfeedsack1.jpeg" alt="Poultry feed bag" fill className="object-cover" />
            </motion.div>
          </motion.div>

          <motion.div variants={slideRight}>
            <h3 className="text-3xl font-bold text-sand-950 mb-4">Poultry Grower Mash</h3>
            <p className="text-sand-600 leading-relaxed mb-6">High-performance feed for commercial growers and layers. Formulated for consistent weight gain and optimal egg production across all poultry breeds.</p>
            <ul className="space-y-3 mb-8">
              {["2mm Pellet Size", "Commercial Growers & Layers", "50kg Bags & 1-Ton Jumbo Bags", "MOQ: 5 Tons"].map((spec) => (
                <li key={spec} className="flex items-center gap-3 text-sand-800">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>
            <Link href="/products/poultry" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline">
              View Product <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Fish — text left, image right */}
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={slideLeft} className="order-2 lg:order-1">
            <h3 className="text-3xl font-bold text-sand-950 mb-4">Floating Fish Feed</h3>
            <p className="text-sand-600 leading-relaxed mb-6">Specially formulated floating feed for catfish and tilapia farming. Engineered for maximum feed conversion, rapid growth rates, and minimal water pollution.</p>
            <ul className="space-y-3 mb-8">
              {["3mm Floating Feed", "Catfish & Tilapia", "50kg Bags & 1-Ton Jumbo Bags", "MOQ: 5 Tons"].map((spec) => (
                <li key={spec} className="flex items-center gap-3 text-sand-800">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>
            <Link href="/products/fish" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline">
              View Product <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div variants={slideRight} className="order-1 lg:order-2 relative h-96 rounded-3xl overflow-hidden shadow-card">
            <Image src="/fishfarm.png" alt="Fish feed" fill className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-sand-950/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                <Fish className="w-4 h-4 text-primary" />
                <span className="text-sand-950 text-sm font-semibold">Floating Fish Feed</span>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute top-6 right-6 w-24 h-32 rounded-2xl overflow-hidden shadow-xl border-2 border-white/30"
            >
              <Image src="/bulkfeedsack2.jpeg" alt="Fish feed bag" fill className="object-cover" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── THREE WAYS ── */}
      <section className="bg-sand-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">How To Work With Us</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-4">Three Ways To Get Started</h2>
            <p className="text-sand-600 max-w-xl mx-auto">Whether you&apos;re a farmer, entrepreneur or distributor — there&apos;s a model that works for you.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-8">
            {WAYS.map((w) => (
              <motion.div key={w.title} variants={fadeUp} className="bg-white rounded-3xl overflow-hidden border border-sand-100 shadow-soft flex flex-col group">
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src={w.step === "01" ? "/img5.png" : w.step === "02" ? "/img1.png" : "/img6.png"}
                    alt={w.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-sand-950/70 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                    <w.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="absolute bottom-4 right-4 text-5xl font-bold text-white/20">{w.step}</span>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-sand-950 mb-3">{w.title}</h3>
                  <p className="text-sand-600 leading-relaxed flex-1 mb-6">{w.desc}</p>
                  <Link href={w.href} className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-3 transition-all no-underline">
                    {w.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — image collage */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft} className="relative h-130">
            <div className="absolute top-0 left-0 w-64 h-72 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img2.png" alt="Raw materials" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-56 h-64 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img3.png" alt="Feed mill" fill className="object-cover" />
            </div>
            <div className="absolute top-1/2 right-8 -translate-y-1/2 w-44 h-48 rounded-3xl overflow-hidden shadow-card border-4 border-sand-50">
              <Image src="/catfish.png" alt="Quality check" fill className="object-cover" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute bottom-12 left-8 bg-primary rounded-2xl px-5 py-4 shadow-green"
            >
              <p className="text-white font-bold text-lg m-0">10+ Years</p>
              <p className="text-primary-light text-sm m-0">Feed Manufacturing</p>
            </motion.div>
          </motion.div>

          {/* Right — why us list */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp}>
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Choose Us</p>
              <h2 className="text-4xl font-bold text-sand-950 mb-4">Built for Serious Buyers</h2>
              <p className="text-sand-600 leading-relaxed mb-8">We don&apos;t do one-time transactions. Our model is built around long-term supply relationships that grow your business.</p>
            </motion.div>

            <div className="space-y-4">
              {WHY_US.map((w) => (
                <motion.div key={w.title} variants={fadeUp} className="flex gap-4 p-5 bg-sand-50 hover:bg-primary-50 rounded-2xl border border-sand-100 transition-colors group">
                  <div className="w-10 h-10 bg-white group-hover:bg-primary rounded-xl flex items-center justify-center shrink-0 shadow-soft transition-colors">
                    <w.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sand-950 mb-1">{w.title}</h4>
                    <p className="text-sm text-sand-600 leading-relaxed">{w.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-3">The Process</p>
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-white/60 max-w-xl mx-auto">From quote request to monthly supply — simple, transparent, reliable.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((s) => (
              <motion.div key={s.n} variants={fadeUp} className="flex gap-4 items-start bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-colors">
                <span className="text-3xl font-bold text-white/20 shrink-0 leading-none">{s.n}</span>
                <p className="text-white font-medium leading-snug">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mt-12">
            <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-sand-950 font-bold rounded-xl transition-all no-underline">
              Start With a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── WHO WE SERVE ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Who We Serve</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">Our Customers</h2>
          <p className="text-sand-600 max-w-xl mx-auto">We work with a wide range of agricultural buyers across Nigeria.</p>
        </motion.div>

        {/* Image banner */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeIn} className="relative h-56 rounded-3xl overflow-hidden mb-12 shadow-card">
          <Image src="/img9.png" alt="Customers" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary/70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-white text-2xl font-bold text-center px-6">
              From small farms to large-scale commercial operations
            </p>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {WHO.map((w) => (
            <motion.div key={w.label} variants={fadeUp} className="flex flex-col items-center gap-3 p-6 bg-white border border-sand-100 rounded-2xl shadow-soft text-center hover:border-primary hover:shadow-card transition-all group">
              <div className="w-10 h-10 bg-primary-50 group-hover:bg-primary rounded-xl flex items-center justify-center transition-colors">
                <w.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              <p className="text-sm font-medium text-sand-800">{w.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/img1.png" alt="Factory" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary-dark/90" />
        </div>
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center"
        >
          <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">Get Started Today</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Place Your First Order?
          </h2>
          <p className="text-white/70 max-w-lg mx-auto mb-10 text-lg leading-relaxed">
            Tell us your feed type, monthly volume and packaging requirement. We&apos;ll send you an ex-factory quotation within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-sand-950 font-bold rounded-xl transition-all no-underline">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl transition-all no-underline backdrop-blur-sm">
              Talk to Sales <HandshakeIcon className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}