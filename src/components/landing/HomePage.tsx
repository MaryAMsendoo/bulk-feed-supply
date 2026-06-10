import Link from "next/link";
import {
  ArrowRight, CheckCircle2, Package, Truck, Tag, Users,
  Factory, ShieldCheck, Clock, ChevronRight, Star,
  Fish, Bird, Store, Building2, Tractor, HandshakeIcon,
} from "lucide-react";

const STATS = [
  { value: "5 Tons", label: "Minimum Order" },
  { value: "120%", label: "Delivery Guarantee" },
  { value: "2", label: "Product Lines" },
  { value: "24hrs", label: "Quote Turnaround" },
];

const PRODUCTS = [
  {
    name: "Poultry Grower Mash",
    tag: "2mm Pellet",
    desc: "High-performance feed for commercial growers and layers. Formulated for consistent weight gain and optimal egg production.",
    specs: ["2mm Pellet Size", "Commercial Growers & Layers", "50kg Bags & 1-Ton Jumbo Bags", "MOQ: 5 Tons"],
    href: "/products/poultry",
    icon: Bird,
    bg: "bg-primary-50",
    iconBg: "bg-primary",
  },
  {
    name: "Floating Fish Feed",
    tag: "3mm Floating",
    desc: "Specially formulated floating feed for catfish and tilapia farming. Engineered for maximum feed conversion and growth rates.",
    specs: ["3mm Floating Feed", "Catfish & Tilapia", "50kg Bags & 1-Ton Jumbo Bags", "MOQ: 5 Tons"],
    href: "/products/fish",
    icon: Fish,
    bg: "bg-accent-50",
    iconBg: "bg-accent",
  },
];

const WAYS = [
  {
    step: "01",
    title: "Buy in Bulk",
    desc: "Purchase directly from our factory and significantly reduce your procurement costs with ex-factory pricing.",
    icon: Package,
    href: "/bulk-purchase",
    cta: "Learn More",
  },
  {
    step: "02",
    title: "Become a Distributor",
    desc: "Build a profitable feed distribution business in your local market with factory-direct pricing and full support.",
    icon: Truck,
    href: "/distributor",
    cta: "Apply Now",
  },
  {
    step: "03",
    title: "Launch Your Feed Brand",
    desc: "We manufacture and package feed under your brand name. You own the brand, we handle production.",
    icon: Tag,
    href: "/private-label",
    cta: "Get Started",
  },
];

const WHY_US = [
  {
    icon: Factory,
    title: "Industrial Production",
    desc: "Full-scale manufacturing facility built for reliable, high-volume monthly supply.",
  },
  {
    icon: ShieldCheck,
    title: "120% Delivery Guarantee",
    desc: "We refund 120% of your deposit if we fail to meet the agreed collection date.",
  },
  {
    icon: Tag,
    title: "Ex-Factory Pricing",
    desc: "Buy directly from the source. No middlemen, no inflated markups.",
  },
  {
    icon: Users,
    title: "Distributor-Friendly",
    desc: "Designed for resellers, agro-dealers and feed marketers who need consistent supply.",
  },
  {
    icon: Star,
    title: "Private Label Ready",
    desc: "Launch your own feed brand without investing millions in a feed mill.",
  },
  {
    icon: Clock,
    title: "Pre-Order System",
    desc: "Predictable scheduling keeps your supply reliable and our pricing competitive.",
  },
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
    <div className="bg-sand-50">

      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/bgImage.jfif')" }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-sand-950/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Industrial Feed Manufacturing · Makurdi, Nigeria
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
              Quality Feed.<br />
              <span className="text-accent">Better Returns.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
              Manufacturing poultry and fish feed for commercial farms, distributors, and private-label brands across Nigeria. MOQ 5 tons. Ex-factory pricing.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all shadow-green no-underline"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/private-label"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all no-underline"
              >
                Private Label
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6">
              {["Ex-Factory Pricing", "MOQ: 5 Tons", "Private Label Available"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-white/80 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary-light" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-primary">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-bold text-white">{s.value}</p>
                <p className="text-primary-light text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Products</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">What We Manufacture</h2>
          <p className="text-sand-600 max-w-xl mx-auto">
            Two high-performance feed lines produced at our Makurdi facility, available for bulk purchase, distribution or private label.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PRODUCTS.map((p) => (
            <div key={p.name} className={`${p.bg} rounded-3xl p-8 border border-sand-100`}>
              <div className={`w-12 h-12 ${p.iconBg} rounded-2xl flex items-center justify-center mb-6`}>
                <p.icon className="w-6 h-6 text-white" />
              </div>
              <div className="inline-flex items-center bg-white text-sand-600 text-xs font-medium px-3 py-1 rounded-full mb-4">
                {p.tag}
              </div>
              <h3 className="text-2xl font-bold text-sand-950 mb-3">{p.name}</h3>
              <p className="text-sand-600 leading-relaxed mb-6">{p.desc}</p>
              <ul className="space-y-2 mb-8">
                {p.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-sm text-sand-800">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-xl transition-all no-underline"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── THREE WAYS ── */}
      <section className="bg-sand-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">How To Work With Us</p>
            <h2 className="text-4xl font-bold text-sand-950 mb-4">Three Ways To Get Started</h2>
            <p className="text-sand-600 max-w-xl mx-auto">
              Whether you're a farmer, entrepreneur or distributor — there's a model that works for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {WAYS.map((w) => (
              <div key={w.title} className="bg-white rounded-3xl p-8 border border-sand-100 shadow-soft flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center">
                    <w.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-4xl font-bold text-sand-100">{w.step}</span>
                </div>
                <h3 className="text-xl font-bold text-sand-950 mb-3">{w.title}</h3>
                <p className="text-sand-600 leading-relaxed flex-1 mb-6">{w.desc}</p>
                <Link
                  href={w.href}
                  className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:gap-3 transition-all no-underline"
                >
                  {w.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Choose Us</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">Built for Serious Buyers</h2>
          <p className="text-sand-600 max-w-xl mx-auto">
            We don't do one-time transactions. Our model is built around long-term supply relationships.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((w) => (
            <div key={w.title} className="flex gap-4 p-6 bg-white rounded-2xl border border-sand-100 shadow-soft">
              <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                <w.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-sand-950 mb-1">{w.title}</h4>
                <p className="text-sm text-sand-600 leading-relaxed">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <p className="text-primary-light text-sm font-semibold tracking-widest uppercase mb-3">The Process</p>
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-white/60 max-w-xl mx-auto">
              From quote request to monthly supply — a simple, transparent process.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((s, i) => (
              <div key={s.n} className="relative flex gap-4 items-start bg-white/5 border border-white/10 rounded-2xl p-5">
                <span className="text-3xl font-bold text-white/20 shrink-0">{s.n}</span>
                <div>
                  <p className="text-white font-medium leading-snug">{s.label}</p>
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                      <ChevronRight className="w-4 h-4 text-white/30" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-sand-950 font-bold rounded-xl transition-all no-underline"
            >
              Start With a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHO WE SERVE ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Who We Serve</p>
          <h2 className="text-4xl font-bold text-sand-950 mb-4">Our Customers</h2>
          <p className="text-sand-600 max-w-xl mx-auto">
            We work with a wide range of agricultural buyers across Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {WHO.map((w) => (
            <div key={w.label} className="flex flex-col items-center gap-3 p-6 bg-white border border-sand-100 rounded-2xl shadow-soft text-center">
              <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                <w.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-sand-800">{w.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-sand-100 border-t border-sand-100">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl font-bold text-sand-950 mb-4">
            Ready to Place Your First Order?
          </h2>
          <p className="text-sand-600 max-w-lg mx-auto mb-8">
            Tell us your feed type, monthly volume and packaging requirement. We'll send you an ex-factory quotation within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl transition-all shadow-green no-underline"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-sand-300 hover:border-primary text-sand-800 hover:text-primary font-bold rounded-xl transition-all no-underline"
            >
              Talk to Sales <HandshakeIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}