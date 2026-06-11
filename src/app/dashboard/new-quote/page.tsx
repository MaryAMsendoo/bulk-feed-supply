// app/(main)/dashboard/new-quote/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Send, CheckCircle2, Upload, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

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

type FormData = {
  feedType: string;
  volume: string;
  packaging: string;
  inquiryType: string;
  collectionDate: string;
  message: string;
  logoFile: File | null;
};

export default function NewQuotePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>({
    feedType: "", volume: "", packaging: "",
    inquiryType: "bulk", collectionDate: "", message: "", logoFile: null,
  });

  const isPrivateLabel = form.inquiryType === "private-label";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleInquiryTypeChange = (value: string) => {
    setForm((prev) => ({ ...prev, inquiryType: value }));
    if (value !== "private-label") {
      setForm((prev) => ({ ...prev, logoFile: null }));
      setLogoPreview(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.includes("image")) {
        alert("Please upload an image file (PNG, JPG, or SVG)");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }
      setForm((prev) => ({ ...prev, logoFile: file }));
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const removeLogo = () => {
    setForm((prev) => ({ ...prev, logoFile: null }));
    setLogoPreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
    
    // Reset after 2 seconds and redirect
    setTimeout(() => {
      router.push("/dashboard/quotes");
    }, 2000);
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl border border-sand-100 shadow-card p-12 text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-sand-950 mb-3">Quote Request Submitted!</h2>
        <p className="text-sand-600 mb-6">Your quote request has been sent. Our team will review and respond within 24 hours.</p>
        <p className="text-sm text-sand-500">Redirecting to your quotes...</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial="hidden" animate="show" variants={fadeUp}>
      <div className="mb-8 flex items-center gap-4">
        <Link href="/dashboard" className="p-2 hover:bg-sand-100 rounded-lg transition-colors no-underline">
          <ArrowLeft className="w-5 h-5 text-sand-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-sand-950 mb-2">Request a Quote</h1>
          <p className="text-sand-600">Fill out the form below and we&apos;ll respond within 24 hours.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-sand-100 shadow-card p-8 lg:p-10">
        <form onSubmit={handleSubmit}>
          {/* Inquiry Type */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-sand-950 mb-3">Inquiry Type *</label>
            <div className="grid sm:grid-cols-2 gap-3">
              {INQUIRY_TYPES.map((type) => (
                <label key={type.value} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  form.inquiryType === type.value ? "border-primary bg-primary-50" : "border-sand-200 hover:border-sand-300 bg-white"
                }`}>
                  <input type="radio" name="inquiryType" value={type.value} checked={form.inquiryType === type.value} onChange={() => handleInquiryTypeChange(type.value)} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${form.inquiryType === type.value ? "border-primary" : "border-sand-300"}`}>
                    {form.inquiryType === type.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <span className={`text-sm font-medium ${form.inquiryType === type.value ? "text-primary" : "text-sand-700"}`}>{type.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Feed Type */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-sand-950 mb-3">Feed Type *</label>
            <div className="grid sm:grid-cols-3 gap-3">
              {FEED_TYPES.map((f) => (
                <label key={f.value} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  form.feedType === f.value ? "border-primary bg-primary-50" : "border-sand-200 hover:border-sand-300 bg-white"
                }`}>
                  <input type="radio" name="feedType" value={f.value} checked={form.feedType === f.value} onChange={handleChange} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${form.feedType === f.value ? "border-primary" : "border-sand-300"}`}>
                    {form.feedType === f.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <span className={`text-xs font-medium ${form.feedType === f.value ? "text-primary" : "text-sand-700"}`}>{f.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Volume */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-sand-950 mb-3">Monthly Volume *</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {VOLUMES.map((v) => (
                <label key={v.value} className={`flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium ${
                  form.volume === v.value ? "border-primary bg-primary-50 text-primary" : "border-sand-200 hover:border-sand-300 text-sand-700 bg-white"
                }`}>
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
                <label key={p.value} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  form.packaging === p.value ? "border-primary bg-primary-50" : "border-sand-200 hover:border-sand-300 bg-white"
                }`}>
                  <input type="radio" name="packaging" value={p.value} checked={form.packaging === p.value} onChange={handleChange} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${form.packaging === p.value ? "border-primary" : "border-sand-300"}`}>
                    {form.packaging === p.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <span className={`text-xs font-medium ${form.packaging === p.value ? "text-primary" : "text-sand-700"}`}>{p.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Logo Upload - Conditional */}
          {isPrivateLabel && (
            <div className="mb-6">
              <label className="block text-sm font-semibold text-sand-950 mb-3">Brand Logo <span className="text-primary text-xs font-normal">(Optional)</span></label>
              {!logoPreview ? (
                <label className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-sand-300 rounded-xl cursor-pointer hover:border-primary transition-colors bg-sand-50">
                  <Upload className="w-8 h-8 text-sand-400 mb-2" />
                  <p className="text-sm text-sand-600">Click to upload your logo</p>
                  <p className="text-xs text-sand-400">PNG, JPG, or SVG (max 5MB)</p>
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              ) : (
                <div className="flex items-center gap-4 p-4 bg-sand-50 rounded-xl border border-sand-200">
                  <Image src={logoPreview} alt="Logo preview" className="w-16 h-16 object-contain bg-white rounded-lg border border-sand-200" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-sand-950">{form.logoFile?.name}</p>
                    <p className="text-xs text-sand-500">Logo will be used for your private label packaging</p>
                  </div>
                  <button type="button" onClick={removeLogo} className="p-2 text-sand-400 hover:text-red-500 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Collection Date */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-sand-950 mb-2">Preferred Collection Date</label>
            <input type="date" name="collectionDate" value={form.collectionDate} onChange={handleChange} className="w-full sm:w-64 px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
          </div>

          {/* Additional Notes */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-sand-950 mb-2">Additional Notes</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Any specific requirements, delivery notes, or questions..." className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 resize-none" />
          </div>

          <button type="submit" disabled={loading || !form.feedType || !form.volume || !form.packaging} className="w-full flex items-center justify-center gap-2 py-4 bg-primary hover:bg-primary-dark disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-bold text-base rounded-xl transition-all shadow-green">
            {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting...</> : <><Send className="w-5 h-5" /> Submit Quote Request</>}
          </button>
        </form>
      </div>
    </motion.div>
  );
}