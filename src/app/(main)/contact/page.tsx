// app/contact/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, MapPin, Phone, Mail, Clock,
  ChevronRight, Send, CheckCircle2, MessageCircle
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const slideLeft = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const slideRight = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", subject: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      <section className="relative h-[45vh] min-h-90 flex items-center">
        <div className="absolute inset-0">
          <Image src="/img3.png" alt="Contact Us" fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-linear-to-r from-sand-950/92 via-sand-950/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors no-underline text-white/60">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-accent">Contact</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Get in<br />
              <span className="text-accent">Touch</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/75 text-lg max-w-xl leading-relaxed">
              Have questions about ordering, distribution, or private label? Our team is ready to help.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT INFO + FORM ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-3 gap-12">

          {/* Contact Info Sidebar */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideLeft} className="space-y-6">
            <div className="bg-white rounded-2xl border border-sand-100 shadow-soft p-6">
              <h3 className="font-bold text-sand-950 mb-5 text-lg">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sand-900 text-sm">Address</p>
                    <p className="text-sand-600 text-sm leading-relaxed">Industrial Layout, Naka Road, Makurdi, Benue State, Nigeria</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sand-900 text-sm">Phone</p>
                    <a href="tel:+2341234567890" className="text-sand-600 text-sm hover:text-primary transition-colors block">+234 (0) 123 456 7890</a>
                    <a href="tel:+2341234567890" className="text-sand-600 text-sm hover:text-primary transition-colors">+234 (0) 123 456 7891</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sand-900 text-sm">Email</p>
                    <a href="mailto:sales@bulkfeedsupply.com" className="text-primary text-sm hover:text-primary-dark transition-colors">sales@bulkfeedsupply.com</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sand-900 text-sm">Business Hours</p>
                    <p className="text-sand-600 text-sm">Monday – Saturday: 8:00am – 4:00pm</p>
                    <p className="text-sand-600 text-sm">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-green-50 rounded-2xl border border-green-100 p-6 text-center">
              <MessageCircle className="w-10 h-10 text-green-600 mx-auto mb-3" />
              <h4 className="font-bold text-sand-950 mb-2">Chat on WhatsApp</h4>
              <p className="text-sand-600 text-sm mb-4">Quickest way to reach our sales team</p>
              <a href="https://wa.me/2341234567890" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all no-underline text-sm">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>

            {/* Factory Visit */}
            <div className="relative h-48 rounded-2xl overflow-hidden shadow-soft">
              <Image src="/img3.png" alt="Our facility" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/60" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <p className="text-white font-bold text-center text-sm leading-relaxed">
                  Visit our facility in Makurdi<br />
                  By appointment only
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={slideRight} className="lg:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-3xl border border-sand-100 shadow-card p-12 text-center">
                <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-sand-950 mb-3">Message Sent!</h2>
                <p className="text-sand-600 leading-relaxed mb-6">
                  Thank you, <span className="font-semibold">{form.name}</span>. We&apos;ve received your message and will respond within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                  className="px-6 py-3 border border-sand-300 hover:border-primary text-sand-800 hover:text-primary font-semibold rounded-xl transition-all cursor-pointer bg-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-sand-100 shadow-card p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-sand-950 mb-2">Send Us a Message</h2>
                <p className="text-sand-600 text-sm mb-8">Fill out the form below and we&apos;ll get back to you within 24 hours.</p>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Full Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required
                      placeholder="John Adeyemi"
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Email Address *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required
                      placeholder="john@adeyemifarms.com"
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Phone Number</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                      placeholder="+234 800 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-sand-950 mb-2">Subject *</label>
                    <select name="subject" value={form.subject} onChange={handleChange} required
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 bg-white">
                      <option value="">Select subject</option>
                      <option value="Quote Request">Quote Request</option>
                      <option value="Distributor Application">Distributor Application</option>
                      <option value="Private Label">Private Label Enquiry</option>
                      <option value="General Question">General Question</option>
                      <option value="Complaint">Complaint / Feedback</option>
                    </select>
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-semibold text-sand-950 mb-2">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={6}
                    placeholder="Tell us how we can help you..."
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 resize-none" />
                </div>

                <button type="submit" disabled={loading || !form.name || !form.email || !form.subject || !form.message}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-primary hover:bg-primary-dark disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-bold text-base rounded-xl transition-all shadow-green">
                  {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</> : <><Send className="w-5 h-5" /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── GOOGLE MAPS ── */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="rounded-3xl overflow-hidden shadow-card h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126218.380266129!2d8.4765426!3d7.73216255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1050f6a5460bda5b%3A0x72abf972b6f4b5e!2sMakurdi%2C%20Benue%20State!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bulk Feed Supply Company Ltd. Location"
          ></iframe>
        </motion.div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-primary-dark">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Work With Us?</h2>
          <p className="text-primary-light mb-6 max-w-lg mx-auto">
            Whether you need a quote, want to distribute our feed, or launch your own brand — we&apos;re here to help.
          </p>
          <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-sand-950 font-bold rounded-xl transition-all no-underline">
            Request a Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}