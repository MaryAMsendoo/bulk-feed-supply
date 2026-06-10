// app/dashboard/layout.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, FileText, ShoppingBag, PlusCircle,
  User, LogOut, ChevronRight, Menu, X, Home,
  ChevronLeft
} from "lucide-react";
import Image from "next/image";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Quotes", href: "/dashboard/quotes", icon: FileText },
  { label: "My Orders", href: "/dashboard/orders", icon: ShoppingBag },
  { label: "New Quote", href: "/dashboard/new-quote", icon: PlusCircle },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("mockSession");
    if (!session) {
      router.push("/login");
    } else {
      const { user: sessionUser } = JSON.parse(session);
      setUser(sessionUser);

      if (sessionUser.role === "admin" && pathname?.startsWith("/dashboard")) {
        router.push("/admin");
      }
    }
  }, [router, pathname]);

  // Get page title from pathname
  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Overview";
    if (pathname === "/dashboard/quotes") return "My Quotes";
    if (pathname === "/dashboard/orders") return "My Orders";
    if (pathname === "/dashboard/new-quote") return "Request a Quote";
    if (pathname === "/dashboard/profile") return "My Profile";
    return "Dashboard";
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-sand-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand-50">
      {/* ===== TOP BAR ===== */}
      {/* Visible on both desktop and mobile */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white  shadow-soft">
        <div className="flex items-center justify-between px-4 lg:px-8 py-3">
          {/* Left side - Back to Home + Page Title (desktop) */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-sand-600 hover:text-primary transition-colors no-underline"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </div>

          {/* Right side - Hamburger (mobile only) + User Info */}
          <div className="flex items-center gap-4">
            {/* User Info */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-sand-950">{user.name}</p>
                <p className="text-xs text-sand-500">Customer</p>
              </div>
              <div className="w-9 h-9 bg-primary-50 rounded-full flex items-center justify-center">
                <span className="text-primary font-semibold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>

            {/* Hamburger Menu Button - Mobile only */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-white border border-sand-200 shadow-sm"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

       
      </div>

      {/* ===== SIDEBAR ===== */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-72 bg-white border-r border-sand-100 z-40
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:shadow-none
          ${sidebarOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"}
        `}
      >
        <div className="p-6 pt-24 lg:pt-6 h-full flex flex-col">

          {/* Navigation */}
          <nav className="flex-1 md:pt-15 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all no-underline ${isActive
                    ? "bg-primary text-white"
                    : "text-sand-700 hover:bg-primary-50 hover:text-primary"
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="mt-8 pt-6 border-t border-sand-100 space-y-2">
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sand-600 hover:bg-sand-50 transition-all no-underline"
              onClick={() => setSidebarOpen(false)}
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <button
              onClick={() => {
                localStorage.removeItem("mockSession");
                router.push("/login");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all cursor-pointer"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-35 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ===== MAIN CONTENT ===== */}
      <main className="lg:ml-72 min-h-screen pt-24 lg:pt-20">
        <div className="px-4 lg:px-8 pb-8">
          {children}
        </div>
      </main>
    </div>
  );
}