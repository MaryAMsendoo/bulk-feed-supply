"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, MapPin, Target, Eye, CheckCircle2,
  Users, Factory, Handshake, Leaf,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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

const VALUES = [
  {
    icon: Factory,
    title: "Manufacturing First",
    desc: "We are manufacturers, not traders. Everything we do is built around reliable, efficient industrial production.",
  },
  {
    icon: Handshake,
    title: "Partnership Model",
    desc: "We don't chase one-time orders. We build long-term supply relationships that grow with your business.",
  },
  {
    icon: Leaf,
    title: "Quality Commitment",
    desc: "Every batch is produced under strict quality control procedures to ensure consistency and reliability.",
  },
  {
    icon: Users,
    title: "Distributor Focused",
    desc: "Our model is designed to help entrepreneurs and distributors build profitable feed businesses.",
  },
];

const TEAM_STATS = [
  { value: "5+", label: "Years in Operation" },
  { value: "500+", label: "Customers Served" },
  { value: "2", label: "Product Lines" },
  { value: "5 Tons", label: "Minimum Order" },
];

const MILESTONES = [
  { year: "2018", title: "Company Founded", desc: "Bulk Feed Supply Company Ltd. was established in Makurdi, Benue State with a mission to serve commercial feed buyers." },
  { year: "2019", title: "First Product Line", desc: "Launched Poultry Grower Mash, our first commercial feed product for growers and layers." },
  { year: "2021", title: "Fish Feed Launch", desc: "Expanded into aquaculture with our 3mm Floating Fish Feed for catfish and tilapia farmers." },
  { year: "2022", title: "Private Label Programme", desc: "Launched our private label manufacturing service, enabling entrepreneurs to own their own feed brands." },
  { year: "2023", title: "Distributor Network", desc: "Formalized our distributor programme, expanding our reach across Nigeria." },
  { year: "2024", title: "Scaling Up", desc: "Increased production capacity to meet growing demand from commercial farms, cooperatives and NGOs." },
];

export default function AboutPage() {
  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-120 flex items-center">
        <div className="absolute inset-0">
          <Image src="/img3.png" alt="Our facility" fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-linear-to-r from-sand-950/90 via-sand-950/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Manufacturing Feed.<br />
              <span className="text-accent">Building Distribution.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-xl leading-relaxed">
              A Nigerian feed manufacturing company built on industrial production, long-term partnerships, and a vision to supply the nation.
            </motion.p>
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
            {TEAM_STATS.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="text-center">
                <p className="text-3xl font-bold text-white">{s.value}</p>
                <p className="text-primary-light text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── WHO WE ARE ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft}>
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Who We Are</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-6">
              Nigeria&apos;s Industrial Feed Manufacturing Partner
            </h2>
            <p className="text-sand-600 leading-relaxed mb-4">
              Bulk Feed Supply Company Ltd. is a Nigerian feed manufacturing company located in Makurdi, Benue State. We specialize in producing poultry and fish feed for commercial buyers, distributors and private-label brands.
            </p>
            <p className="text-sand-600 leading-relaxed mb-4">
              Unlike traditional feed companies that focus on retail sales, we focus on industrial production and distribution partnerships. Our customers purchase in bulk and require reliable monthly supply.
            </p>
            <p className="text-sand-600 leading-relaxed mb-8">
              By operating on a pre-order manufacturing system, we maintain production efficiency, predictable scheduling and competitive pricing — passing the benefits directly to our customers.
            </p>
            <div className="flex flex-col gap-3 mb-8">
              {[
                "Industrial-scale manufacturing facility",
                "Pre-order system for predictable supply",
                "Private label manufacturing available",
                "Distributor programme across Nigeria",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sand-700">{point}</span>
                </div>
              ))}
            </div>
            <Link href="/quote" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline">
              Work With Us <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Image collage */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight} className="relative h-125">
            <div className="absolute top-0 right-0 w-64 h-72 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img1.png" alt="Warehouse" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-60 h-64 rounded-3xl overflow-hidden shadow-card">
              <Image src="/img2.png" alt="Raw materials" fill className="object-cover" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-48 rounded-3xl overflow-hidden shadow-card border-4 border-sand-50">
              <Image src="/fishfarm2.png" alt="Quality check" fill className="object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute bottom-10 right-4 bg-accent rounded-2xl px-5 py-4 shadow-green"
            >
              <p className="text-sand-950 font-bold text-lg m-0">120% Guarantee</p>
              <p className="text-sand-800 text-sm m-0">On every delivery</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="bg-sand-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Purpose</p>
            <h2 className="text-4xl font-bold text-sand-950">Mission & Vision</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft}
              className="bg-white rounded-3xl p-10 border border-sand-100 shadow-soft"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-sand-950 mb-4">Our Mission</h3>
              <p className="text-sand-600 leading-relaxed text-lg">
                To become Nigeria&apos;s preferred manufacturing partner for feed distributors, farmers and private-label brands — delivering reliable supply, competitive pricing and consistent quality.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight}
              className="bg-primary-dark rounded-3xl p-10 shadow-green"
            >
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-primary-light" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-primary-light leading-relaxed text-lg">
                To build the largest network of independent feed brands and distributors supplied from a common manufacturing platform — transforming how feed reaches Nigerian farmers.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">What Drives Us</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">Our Values</h2>
          <p className="text-sand-600 max-w-xl mx-auto">The principles that guide how we manufacture, partner and grow.</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => (
            <motion.div key={v.title} variants={fadeUp} className="bg-white rounded-2xl p-6 border border-sand-100 shadow-soft text-center group hover:border-primary hover:shadow-card transition-all">
              <div className="w-12 h-12 bg-primary-50 group-hover:bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors">
                <v.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-bold text-sand-950 mb-2">{v.title}</h4>
              <p className="text-sm text-sand-600 leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-3">Our Journey</p>
            <h2 className="text-4xl font-bold text-white mb-4">How We Got Here</h2>
            <p className="text-white/60 max-w-xl mx-auto">From a small operation in Makurdi to a growing national manufacturing partner.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  variants={fadeUp}
                  className={`relative flex gap-8 items-start ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} flex-row`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 lg:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 mt-1.5 shrink-0 shadow-lg" />

                  {/* Content */}
                  <div className={`ml-14 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? "lg:pr-16" : "lg:pl-16"}`}>
                    <div className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition-colors">
                      <span className="inline-block bg-accent text-sand-950 text-xs font-bold px-3 py-1 rounded-full mb-3">{m.year}</span>
                      <h4 className="text-white font-bold text-lg mb-2">{m.title}</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block lg:w-1/2" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── LOCATION ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft}>
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Find Us</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-6">Our Location</h2>
            <p className="text-sand-600 leading-relaxed mb-8">
              Our production facility is located in the Industrial Layout of Makurdi, Benue State. Customers are welcome to visit by appointment for facility tours, sample collection or order inspection.
            </p>
            <div className="space-y-4 mb-8">
              {[
                { label: "Address", value: "Industrial Layout, Naka Road, Makurdi, Benue State, Nigeria" },
                { label: "Business Hours", value: "Monday – Saturday, 8:00am – 4:00pm" },
                { label: "Phone", value: "+234 (0) 123 456 7890" },
                { label: "Email", value: "sales@bulkfeedsupply.com" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 p-4 bg-sand-100 rounded-xl">
                  <span className="text-sm font-semibold text-sand-950 w-28 shrink-0">{item.label}</span>
                  <span className="text-sm text-sand-600">{item.value}</span>
                </div>
              ))}
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline">
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight} className="relative h-96 rounded-3xl overflow-hidden shadow-card">
            <Image src="/img3.png" alt="Our facility" fill className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-sand-950/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sand-950 text-sm m-0">Bulk Feed Supply Co. Ltd.</p>
                    <p className="text-sand-600 text-xs m-0">Industrial Layout, Naka Road, Makurdi</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-sand-100 border-t border-sand-100">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl font-bold text-sand-950 mb-4">Ready to Partner With Us?</h2>
          <p className="text-sand-600 max-w-lg mx-auto mb-8">
            Join hundreds of farms, cooperatives and distributors who rely on us for consistent monthly supply.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl transition-all no-underline shadow-green">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-sand-300 hover:border-primary text-sand-800 hover:text-primary font-bold rounded-xl transition-all no-underline">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}