// app/register/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Eye, EyeOff, UserPlus, ChevronRight, CheckCircle2,
  AlertCircle, Building2, Phone, Mail, User
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

type FormData = {
  name: string;
  company: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "",
    company: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const validateForm = () => {
    if (!form.name.trim()) {
      setError("Full name is required");
      return false;
    }
    if (!form.email.trim()) {
      setError("Email address is required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (!form.phone.trim()) {
      setError("Phone number is required");
      return false;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setError("");

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock registration - in real app, this would create a user in database
    // For demo, we'll just show success and redirect to login
    setSuccess(true);
    
    // Store registration info in localStorage for demo
    const pendingUser = {
      name: form.name,
      email: form.email,
      company: form.company,
      phone: form.phone,
      registeredAt: new Date().toISOString(),
    };
    localStorage.setItem("pendingRegistration", JSON.stringify(pendingUser));

    setLoading(false);
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
      router.push("/login");
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-sand-50 flex flex-col">
        
        <div className="flex-1 flex items-center justify-center px-6 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl border border-sand-100 shadow-card p-12 text-center max-w-md"
          >
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-sand-950 mb-3">Registration Successful!</h2>
            <p className="text-sand-600 leading-relaxed mb-6">
              Your account has been created. You can now log in with your credentials.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-sand-500">
              <div className="w-4 h-4 border-2 border-sand-300 border-t-primary rounded-full animate-spin" />
              Redirecting to login...
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand-50 flex flex-col">
      {/* Simple header */}
      <div className="border-b border-sand-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link href="/" className="flex items-center no-underline">
            <Image src="/logo.png" alt="Bulk Feed Supply" width={120} height={48} className="h-12 w-auto object-contain" />
          </Link>
        </div>
      </div>

      {/* Register Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="w-full max-w-lg"
        >
          <div className="bg-white rounded-3xl border border-sand-100 shadow-card p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-sand-950 mb-2">Create an Account</h1>
              <p className="text-sand-600 text-sm">Register to manage quotes, orders, and track your feed purchases.</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-3 bg-red-50 rounded-xl border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-sand-950 mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-400" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Adeyemi"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all"
                  />
                </div>
              </div>

              {/* Company Name */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-sand-950 mb-2">
                  Company / Farm Name
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-400" />
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Adeyemi Farms Ltd."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-sand-950 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-400" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@adeyemifarms.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-sand-950 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="+234 800 000 0000"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-sand-950 mb-2">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-400 hover:text-primary transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-xs text-sand-500 mt-1">Must be at least 6 characters</p>
              </div>

              {/* Confirm Password */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-sand-950 mb-2">
                  Confirm Password *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-400 hover:text-primary transition-colors cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-primary hover:bg-primary-dark disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-green"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account...
                  </div>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-sand-600">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:text-primary-dark font-semibold no-underline">
                  Sign in
                </Link>
              </p>
            </div>

            {/* Back to site */}
            <div className="mt-4 text-center">
              <Link href="/" className="text-xs text-sand-500 hover:text-sand-700 transition-colors no-underline">
                ← Back to home
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}