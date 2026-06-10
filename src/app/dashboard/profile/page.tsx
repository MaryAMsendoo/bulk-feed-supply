// app/(main)/dashboard/profile/page.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Building2, Phone, Mail, MapPin, Save, CheckCircle2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    address: "",
  });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem("mockSession");
    if (session) {
      const { user: sessionUser } = JSON.parse(session);
      setUser({
        name: sessionUser.name || "",
        email: sessionUser.email || "",
        company: sessionUser.company || "Adeyemi Farms Ltd.",
        phone: "+234 801 234 5678",
        address: "Industrial Layout, Naka Road, Makurdi, Benue State",
      });
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setSaved(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <motion.div initial="hidden" animate="show" variants={fadeUp}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-sand-950 mb-2">My Profile</h1>
        <p className="text-sand-600">Manage your account information and preferences.</p>
      </div>

      <div className="bg-white rounded-3xl border border-sand-100 shadow-card p-8 lg:p-10">
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-sand-950 mb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-sand-500" /> Full Name *
              </label>
              <input type="text" name="name" value={user.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-sand-950 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-sand-500" /> Email Address *
              </label>
              <input type="email" name="email" value={user.email} onChange={handleChange} required disabled className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-sand-500" />
              <p className="text-xs text-sand-500 mt-1">Email cannot be changed</p>
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-semibold text-sand-950 mb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-sand-500" /> Company / Farm Name
              </label>
              <input type="text" name="company" value={user.company} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-sand-950 mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4 text-sand-500" /> Phone Number *
              </label>
              <input type="tel" name="phone" value={user.phone} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50" />
            </div>

            {/* Address - Full width */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-sand-950 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sand-500" /> Collection Address
              </label>
              <textarea name="address" value={user.address} onChange={handleChange} rows={2} className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 resize-none" />
              <p className="text-xs text-sand-500 mt-1">All orders are collected from our Makurdi facility. This address is for reference.</p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <button type="submit" disabled={loading} className="px-6 py-3 bg-primary hover:bg-primary-dark disabled:bg-sand-300 text-white font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer">
              {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><Save className="w-4 h-4" /> Save Changes</>}
            </button>
            {saved && (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm">Profile updated successfully!</span>
              </div>
            )}
          </div>
        </form>
      </div>
    </motion.div>
  );
}