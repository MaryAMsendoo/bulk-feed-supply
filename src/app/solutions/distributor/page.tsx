// app/distributor/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Users, TrendingUp,
  ShieldCheck, Truck, ChevronRight, MapPin,
  Phone, Mail, Send
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const slideLeft = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const slideRight = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

const BENEFITS = [
  { icon: TrendingUp, title: "Factory-Direct Pricing", desc: "Purchase directly from our facility at ex-factory rates — no middlemen, better margins for you." },
  { icon: Truck, title: "Consistent Supply", desc: "Reliable monthly manufacturing ensures your customers never face stockouts." },
  { icon: Users, title: "Marketing Support", desc: "We provide collateral and support to help you grow your local feed business." },
  { icon: ShieldCheck, title: "Territory Development", desc: "Exclusive or semi-exclusive territories available for committed distributors." },
  { icon: TrendingUp, title: "Bulk Order Incentives", desc: "Volume-based discounts and better pricing as your order size grows." },
  { icon: MapPin, title: "Local Market Focus", desc: "Build a profitable feed distribution business in your community." },
];

const IDEAL_FOR = [
  "Agro Dealers", "Feed Retailers", "Farmer Associations",
  "Cooperatives", "Entrepreneurs", "Agricultural Marketers"
];

type FormData = {
  name: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  experience: string;
  volume: string;
  message: string;
};

export default function DistributorPage() {
  const [form, setForm] = useState<FormData>({
    name: "", company: "", phone: "", email: "",
    location: "", experience: "", volume: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[55vh] min-h-110 flex items-center">
        <div className="absolute inset-0">
          <Image src="/img1.png" alt="Become a Distributor" fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-linear-to-r from-sand-950/92 via-sand-950/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors no-underline text-white/60">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-accent">Become a Distributor</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Become a<br />
              <span className="text-accent">Feed Distributor</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-xl leading-relaxed mb-8">
              Build a profitable feed distribution business in your local market with factory-direct pricing and full support from our team.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link href="#apply-form" className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all shadow-green no-underline">
                Apply as Distributor <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all no-underline">
                Talk to Distributor Team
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
              { value: "5 Tons", label: "Minimum Order" },
              { value: "Factory", label: "Direct Pricing" },
              { value: "24hrs", label: "Quote Turnaround" },
              { value: "120%", label: "Delivery Guarantee" },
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
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Become a Distributor</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-6">Grow Your Feed Business With Factory Support</h2>
            <p className="text-sand-600 leading-relaxed mb-4">
              We are expanding our network of feed distributors across Nigeria. As a distributor, you purchase directly from our factory and develop customers in your territory with our full support.
            </p>
            <p className="text-sand-600 leading-relaxed mb-8">
              Unlike traditional supply chains, we give you factory-direct pricing, consistent product availability, and marketing support — everything you need to build a sustainable feed business.
            </p>
            <div className="flex flex-col gap-3 mb-8">
              {[
                "Factory-direct ex-factory pricing",
                "Reliable monthly manufacturing",
                "Marketing and sales collateral",
                "Territory growth opportunities",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sand-700">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight} className="relative h-125">
            <div className="absolute top-0 right-0 w-72 h-80 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img9.png" alt="Distributor network" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-56 h-60 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img5.png" alt="Feed distribution" fill className="object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute bottom-20 right-4 bg-white rounded-2xl shadow-card px-5 py-4"
            >
              <p className="text-sand-950 font-bold text-sm m-0">MOQ: 5 Tons</p>
              <p className="text-sand-600 text-xs m-0">Start your business</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="bg-sand-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Distributor Benefits</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-4">What You Get</h2>
            <p className="text-sand-600 max-w-xl mx-auto">Everything you need to succeed as a feed distributor.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b) => (
              <motion.div key={b.title} variants={fadeUp} className="flex gap-5 p-6 bg-white rounded-2xl border border-sand-100 shadow-soft group hover:border-primary hover:shadow-card transition-all">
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

      {/* ── IDEAL FOR ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Perfect For</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">Ideal Distributor Candidates</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {IDEAL_FOR.map((item) => (
            <motion.div key={item} variants={fadeUp} className="flex items-center gap-2 p-4 bg-white rounded-xl border border-sand-100 shadow-soft">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm font-medium text-sand-700">{item}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── APPLICATION FORM ── */}
      <section id="apply-form" className="max-w-4xl mx-auto px-6 py-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
          <h2 className="text-3xl font-bold text-sand-950 mb-3">Apply to Become a Distributor</h2>
          <p className="text-sand-600">Fill out the form below and our distributor team will contact you within 48 hours.</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft}>
          {submitted ? (
            <div className="bg-white rounded-3xl border border-sand-100 shadow-card p-12 text-center">
              <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-sand-950 mb-3">Application Received!</h2>
              <p className="text-sand-600 leading-relaxed mb-6">
                Thank you, <span className="font-semibold">{form.name}</span>. Our distributor team will review your application and contact you within 48 hours.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", company: "", phone: "", email: "", location: "", experience: "", volume: "", message: "" }); }}
                className="px-6 py-3 border border-sand-300 hover:border-primary text-sand-800 hover:text-primary font-semibold rounded-xl transition-all cursor-pointer bg-white"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-sand-100 shadow-card p-8 lg:p-10">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Full Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Company Name *</label>
                  <input type="text" name="company" value={form.company} onChange={handleChange} required
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Phone Number *</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} required
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Your Location / Territory *</label>
                  <input type="text" name="location" value={form.location} onChange={handleChange} required
                    placeholder="City, State"
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Estimated Monthly Volume (Tons) *</label>
                  <select name="volume" value={form.volume} onChange={handleChange} required
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 bg-white">
                    <option value="">Select volume</option>
                    <option value="5-10">5 – 10 Tons</option>
                    <option value="10-25">10 – 25 Tons</option>
                    <option value="25-50">25 – 50 Tons</option>
                    <option value="50+">50+ Tons</option>
                  </select>
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold text-sand-950 mb-2">Previous Experience in Feed/Agribusiness</label>
                <textarea name="experience" value={form.experience} onChange={handleChange} rows={3}
                  placeholder="Tell us about your experience, if any, with feed distribution or agriculture..."
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 resize-none" />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-sand-950 mb-2">Additional Notes</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={3}
                  placeholder="Any questions or specific requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 resize-none" />
              </div>

              <button type="submit" disabled={loading || !form.name || !form.company || !form.phone || !form.location || !form.volume}
                className="w-full flex items-center justify-center gap-2 py-4 bg-primary hover:bg-primary-dark disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-bold text-base rounded-xl transition-all shadow-green">
                {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting...</> : <><Send className="w-5 h-5" /> Submit Distributor Application</>}
              </button>
            </form>
          )}
        </motion.div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/img3.png" alt="Distributor network" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary-dark/90" />
        </div>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
          <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">Ready to Grow?</p>
          <h2 className="text-3xl font-bold text-white mb-4">Start Your Feed Distribution Business Today</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-8">
            Join our growing network of distributors across Nigeria.
          </p>
          
        </motion.div>
      </section>

    </div>
  );
}