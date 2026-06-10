// app/login/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Eye, EyeOff, LogIn, ChevronRight, CheckCircle2,
  AlertCircle
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Mock users for demo
const MOCK_USERS = [
  { email: "admin@bulkfeedsupply.com", password: "admin123", role: "admin", name: "Admin User" },
  { email: "customer@example.com", password: "customer123", role: "customer", name: "John Adeyemi", company: "Adeyemi Farms" },
];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [e.target.name]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock authentication
    const user = MOCK_USERS.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (user) {
      // Store mock session
      localStorage.setItem(
        "mockSession",
        JSON.stringify({
          user: {
            id: user.email === "admin@bulkfeedsupply.com" ? "admin-1" : "cust-1",
            email: user.email,
            name: user.name,
            company: user.company || "",
            role: user.role,
          },
          expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        })
      );

      // Redirect based on role
      if (user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } else {
      setError("Invalid email or password. Try: customer@example.com / customer123");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-sand-50 flex flex-col">
     

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-3xl border border-sand-100 shadow-card p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <LogIn className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-sand-950 mb-2">Welcome Back</h1>
              <p className="text-sand-600 text-sm">Sign in to your account to manage orders, quotes, and more.</p>
            </div>

            {/* Demo Credentials Notice */}
            <div className="mb-6 p-3 bg-primary-50 rounded-xl border border-primary/20">
              <p className="text-xs text-primary-dark text-center">
                🔐 Demo Credentials:<br />
                Customer: customer@example.com / customer123<br />
                Admin: admin@bulkfeedsupply.com / admin123
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-3 bg-red-50 rounded-xl border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-sand-950 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-950 placeholder-sand-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-50 transition-all"
                />
              </div>

              {/* Password */}
              <div className="mb-3">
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
              </div>

              {/* Remember me & Forgot password */}
              <div className="flex items-center justify-between mb-8">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={form.rememberMe}
                    onChange={handleChange}
                    className="w-4 h-4 rounded border-sand-300 text-primary focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm text-sand-600">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-sm text-primary hover:text-primary-dark transition-colors no-underline">
                  Forgot password?
                </Link>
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
                    Signing in...
                  </div>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-sand-600">
                Don't have an account?{" "}
                <Link href="/register" className="text-primary hover:text-primary-dark font-semibold no-underline">
                  Create an account
                </Link>
              </p>
            </div>

            {/* Guest link */}
            <div className="mt-4 text-center">
              <Link href="/" className="text-xs text-sand-500 hover:text-sand-700 transition-colors no-underline">
                Continue as guest →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}