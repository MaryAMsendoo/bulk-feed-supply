// app/quote/page.tsx
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Clock, ShieldCheck,
  Phone, Mail, MapPin, ChevronRight, Send,
  Upload, X
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const slideLeft = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const slideRight = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

const FEED_TYPES = [
  { value: "poultry", label: "Poultry Grower Mash (2mm Pellet)" },
  { value: "fish", label: "Floating Fish Feed (3mm)" },
  { value: "both", label: "Both Products" },
];

const PACKAGING = [
  { value: "50kg", label: "50kg Bags" },
  { value: "jumbo", label: "1-Ton Jumbo Bags" },
  { value: "both", label: "Combination of Both" },
];

const VOLUMES = [
  { value: "5-10", label: "5 – 10 Tons" },
  { value: "10-25", label: "10 – 25 Tons" },
  { value: "25-50", label: "25 – 50 Tons" },
  { value: "50+", label: "50+ Tons" },
];

const INQUIRY_TYPES = [
  { value: "bulk", label: "Bulk Purchase (Regular Order)" },
  { value: "private-label", label: "Private Label – Launch My Own Brand" },
];

const WHY = [
  { icon: Clock, text: "Quote response within 24 hours" },
  { icon: ShieldCheck, text: "120% deposit refund guarantee" },
  { icon: CheckCircle2, text: "No obligation to proceed" },
  { icon: Mail, text: "Confirmation sent to your email" },
];

type FormData = {
  name: string;
  company: string;
  phone: string;
  email: string;
  inquiryType: string;
  feedType: string;
  volume: string;
  packaging: string;
  collectionDate: string;
  message: string;
  logoFile: File | null;
};

export default function QuotePage() {
  const [form, setForm] = useState<FormData>({
    name: "", company: "", phone: "", email: "",
    inquiryType: "bulk",
    feedType: "", volume: "", packaging: "",
    collectionDate: "", message: "",
    logoFile: null,
  });
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleInquiryTypeChange = (value: string) => {
    setForm((prev) => ({ ...prev, inquiryType: value }));
    // Clear logo if switching away from private label
    if (value !== "private-label") {
      setForm((prev) => ({ ...prev, logoFile: null }));
      setLogoPreview(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.includes("image")) {
        alert("Please upload an image file (PNG, JPG, or SVG)");
        return;
      }
      // Validate size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }
      setForm((prev) => ({ ...prev, logoFile: file }));
      const preview = URL.createObjectURL(file);
      setLogoPreview(preview);
    }
  };

  const removeLogo = () => {
    setForm((prev) => ({ ...prev, logoFile: null }));
    setLogoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // In a real implementation, you would upload the file to a server here
    // For now, we&apos;ll simulate the API call
    await new Promise((res) => setTimeout(res, 1500));
    
    // Log the form data including logo file
    console.log("Form submitted:", {
      ...form,
      logoFileName: form.logoFile?.name,
    });
    
    setLoading(false);
    setSubmitted(true);
  };

  const isPrivateLabel = form.inquiryType === "private-label";

  return (
    <div className="bg-sand-50 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[50vh] min-h-100 flex items-center">
        <div className="absolute inset-0">
          <Image src="/img1.png" alt="Request a quote" fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-linear-to-r from-sand-950/92 via-sand-950/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors no-underline text-white/60">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-accent">Request a Quote</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Request a<br />
              <span className="text-accent">Quote</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-lg leading-relaxed">
              Tell us your requirements and we&apos;ll send you an ex-factory quotation within 24 hours. No obligation.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── FORM + SIDEBAR ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-3 gap-12">

          {/* ── FORM — 2 cols ── */}
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft}
            className="lg:col-span-2"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl border border-sand-100 shadow-card p-12 text-center"
              >
                <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-sand-950 mb-3">Quote Request Received!</h2>
                <p className="text-sand-600 leading-relaxed max-w-md mx-auto mb-8">
                  Thank you, <span className="font-semibold text-sand-950">{form.name}</span>. we&apos;ve received your request and will send you an ex-factory quotation within 24 hours.
                </p>
                <div className="bg-sand-50 rounded-2xl p-6 text-left max-w-sm mx-auto mb-8 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-sand-600">Inquiry Type</span>
                    <span className="font-medium text-sand-950 capitalize">{form.inquiryType === "private-label" ? "Private Label" : "Bulk Purchase"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-sand-600">Feed Type</span>
                    <span className="font-medium text-sand-950 capitalize">{form.feedType}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-sand-600">Monthly Volume</span>
                    <span className="font-medium text-sand-950">{form.volume} Tons</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-sand-600">Packaging</span>
                    <span className="font-medium text-sand-950 capitalize">{form.packaging}</span>
                  </div>
                  {isPrivateLabel && form.logoFile && (
                    <div className="flex justify-between text-sm">
                      <span className="text-sand-600">Logo Uploaded</span>
                      <span className="font-medium text-sand-950">{form.logoFile.name}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => { 
                      setSubmitted(false); 
                      setForm({ 
                        name: "", company: "", phone: "", email: "",
                        inquiryType: "bulk", feedType: "", volume: "", packaging: "",
                        collectionDate: "", message: "", logoFile: null,
                      });
                      setLogoPreview(null);
                    }}
                    className="px-6 py-3 border border-sand-300 hover:border-primary text-sand-800 hover:text-primary font-semibold rounded-xl transition-all cursor-pointer bg-white"
                  >
                    Submit Another
                  </button>
                  <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all no-underline">
                    Back to Home <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-sand-100 shadow-card p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-sand-950 mb-2">Your Details</h2>
                <p className="text-sand-600 text-sm mb-8">All fields marked * are required.</p>

                {/* Personal info */}
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Full Name *</label>
                    <input
                      type="text" name="name" value={form.name} onChange={handleChange} required
                      placeholder="John Adeyemi"
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 text-sm placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Company / Farm Name</label>
                    <input
                      type="text" name="company" value={form.company} onChange={handleChange}
                      placeholder="Adeyemi Farms Ltd."
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 text-sm placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Phone Number *</label>
                    <input
                      type="tel" name="phone" value={form.phone} onChange={handleChange} required
                      placeholder="+234 800 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 text-sm placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Email Address</label>
                    <input
                      type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="john@adeyemifarms.com"
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 text-sm placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all bg-white"
                    />
                  </div>
                </div>

                <div className="border-t border-sand-100 my-8" />

                {/* Inquiry Type */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-sand-950 mb-3">Inquiry Type *</label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {INQUIRY_TYPES.map((type) => (
                      <label
                        key={type.value}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          form.inquiryType === type.value
                            ? "border-primary bg-primary-50"
                            : "border-sand-200 hover:border-sand-300 bg-white"
                        }`}
                      >
                        <input
                          type="radio" name="inquiryType" value={type.value}
                          checked={form.inquiryType === type.value}
                          onChange={() => handleInquiryTypeChange(type.value)}
                          className="hidden"
                        />
                        <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                          form.inquiryType === type.value ? "border-primary" : "border-sand-300"
                        }`}>
                          {form.inquiryType === type.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                        </div>
                        <span className={`text-sm font-medium ${form.inquiryType === type.value ? "text-primary" : "text-sand-700"}`}>
                          {type.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Feed type */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-sand-950 mb-3">Feed Type *</label>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {FEED_TYPES.map((f) => (
                      <label
                        key={f.value}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          form.feedType === f.value
                            ? "border-primary bg-primary-50"
                            : "border-sand-200 hover:border-sand-300 bg-white"
                        }`}
                      >
                        <input
                          type="radio" name="feedType" value={f.value}
                          checked={form.feedType === f.value}
                          onChange={handleChange}
                          className="hidden"
                        />
                        <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                          form.feedType === f.value ? "border-primary" : "border-sand-300"
                        }`}>
                          {form.feedType === f.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                        </div>
                        <span className={`text-xs font-medium ${form.feedType === f.value ? "text-primary" : "text-sand-700"}`}>
                          {f.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Volume */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-sand-950 mb-3">Monthly Volume *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {VOLUMES.map((v) => (
                      <label
                        key={v.value}
                        className={`flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium ${
                          form.volume === v.value
                            ? "border-primary bg-primary-50 text-primary"
                            : "border-sand-200 hover:border-sand-300 text-sand-700 bg-white"
                        }`}
                      >
                        <input type="radio" name="volume" value={v.value} checked={form.volume === v.value} onChange={handleChange} className="hidden" />
                        {v.label}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Packaging */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-sand-950 mb-3">Packaging Preference *</label>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {PACKAGING.map((p) => (
                      <label
                        key={p.value}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          form.packaging === p.value
                            ? "border-primary bg-primary-50"
                            : "border-sand-200 hover:border-sand-300 bg-white"
                        }`}
                      >
                        <input type="radio" name="packaging" value={p.value} checked={form.packaging === p.value} onChange={handleChange} className="hidden" />
                        <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${form.packaging === p.value ? "border-primary" : "border-sand-300"}`}>
                          {form.packaging === p.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                        </div>
                        <span className={`text-xs font-medium ${form.packaging === p.value ? "text-primary" : "text-sand-700"}`}>{p.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Logo Upload - Conditional for Private Label */}
                {isPrivateLabel && (
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-sand-950 mb-3">
                      Brand Logo <span className="text-primary text-xs font-normal">(Optional – for private label packaging)</span>
                    </label>
                    <div className="flex flex-col gap-3">
                      {!logoPreview ? (
                        <label className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-sand-300 rounded-xl cursor-pointer hover:border-primary transition-colors bg-sand-50">
                          <div className="flex flex-col items-center gap-2">
                            <Upload className="w-8 h-8 text-sand-400" />
                            <p className="text-sm text-sand-600">Click to upload your logo</p>
                            <p className="text-xs text-sand-400">PNG, JPG, or SVG (max 5MB)</p>
                          </div>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                          />
                        </label>
                      ) : (
                        <div className="flex items-center gap-4 p-4 bg-sand-50 rounded-xl border border-sand-200">
                          <div className="w-20 h-20 bg-white rounded-lg border border-sand-200 flex items-center justify-center overflow-hidden">
                            <Image src={logoPreview} alt="Logo preview" className="max-w-full max-h-full object-contain" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-sand-950">{form.logoFile?.name}</p>
                            <p className="text-xs text-sand-500">Logo uploaded for your private label packaging</p>
                          </div>
                          <button
                            type="button"
                            onClick={removeLogo}
                            className="p-2 text-sand-400 hover:text-red-500 transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Collection date */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Preferred Collection Date</label>
                  <input
                    type="date" name="collectionDate" value={form.collectionDate} onChange={handleChange}
                    className="w-full sm:w-64 px-4 py-3 rounded-xl border border-sand-300 text-sand-950 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all bg-white"
                  />
                </div>

                {/* Additional notes */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Additional Notes</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange} rows={4}
                    placeholder={isPrivateLabel ? "Tell us about your brand, target market, or any specific requirements..." : "Any specific requirements, delivery notes, or questions..."}
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 text-sm placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !form.name || !form.phone || !form.feedType || !form.volume || !form.packaging}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-primary hover:bg-primary-dark disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-bold text-base rounded-xl transition-all shadow-green"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Quote Request
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* ── SIDEBAR ── */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight} className="space-y-6">

            {/* What happens next */}
            <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-6">
              <h3 className="font-bold text-sand-950 mb-4">What Happens Next</h3>
              <div className="space-y-4">
                {WHY.map((w) => (
                  <div key={w.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                      <w.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-sand-700">{w.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Private Label Note - shows when Private Label is selected */}
            {isPrivateLabel && (
              <div className="bg-accent/10 rounded-2xl p-6 border-l-4 border-accent">
                <p className="text-accent-dark text-xs font-semibold tracking-widest uppercase mb-2">Private Label</p>
                <p className="text-sand-800 text-sm font-medium mb-2">You&apos;re launching your own brand!</p>
                <p className="text-sand-600 text-xs leading-relaxed">
                  we&apos;ll reach out to discuss your brand vision, packaging design, and production timeline. Logo upload helps us prepare your custom quote.
                </p>
              </div>
            )}

            {/* MOQ notice */}
            <div className="bg-primary-dark rounded-2xl p-6">
              <p className="text-primary-light text-xs font-semibold tracking-widest uppercase mb-2">Minimum Order</p>
              <p className="text-white font-bold text-3xl mb-1">5 Tons</p>
              <p className="text-white/60 text-sm">Per order. Available in 50kg bags or 1-ton jumbo bags.</p>
              {isPrivateLabel && (
                <p className="text-primary-light text-xs mt-3">Same minimum applies for private label runs</p>
              )}
            </div>

            {/* Contact alt */}
            <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-6">
              <h3 className="font-bold text-sand-950 mb-4">Prefer to Call?</h3>
              <div className="space-y-3">
                <a href="tel:+2341234567890" className="flex items-center gap-3 no-underline group">
                  <div className="w-8 h-8 bg-primary-50 group-hover:bg-primary rounded-lg flex items-center justify-center shrink-0 transition-colors">
                    <Phone className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-sm text-sand-700 group-hover:text-primary transition-colors">+234 (0) 123 456 7890</span>
                </a>
                <a href="mailto:sales@bulkfeedsupply.com" className="flex items-center gap-3 no-underline group">
                  <div className="w-8 h-8 bg-primary-50 group-hover:bg-primary rounded-lg flex items-center justify-center shrink-0 transition-colors">
                    <Mail className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-sm text-sand-700 group-hover:text-primary transition-colors">sales@bulkfeedsupply.com</span>
                </a>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm text-sand-700">Industrial Layout, Naka Road, Makurdi, Benue State</span>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative h-48 rounded-2xl overflow-hidden shadow-soft">
              <Image src="/img2.png" alt="Our facility" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/60" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <p className="text-white font-bold text-center text-sm leading-relaxed">
                  Visit our facility in Makurdi for a sample or inspection
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}