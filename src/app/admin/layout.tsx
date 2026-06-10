// app/admin/layout.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, FileText, ShoppingBag, Users,
  Package, User, LogOut, ChevronRight, Menu, X, Home,
  ChevronLeft, Settings
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Quote Requests", href: "/admin/quotes", icon: FileText },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Settings", href: "/admin/settings", icon: Settings },
  { label: "Profile", href: "/admin/profile", icon: User },
];

export default function AdminLayout({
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
      if (sessionUser.role !== "admin") {
        router.push("/dashboard");
      } else {
        setUser(sessionUser);
      }
    }
  }, [router, pathname]);

  const getPageTitle = () => {
    if (pathname === "/admin") return "Overview";
    if (pathname === "/admin/quotes") return "Quote Requests";
    if (pathname === "/admin/orders") return "Orders";
    if (pathname === "/admin/customers") return "Customers";
    if (pathname === "/admin/products") return "Products";
    if (pathname === "/admin/profile") return "Profile";
    return "Admin";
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
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-soft">
        <div className="flex items-center justify-between px-4 lg:px-8 py-3">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-sand-600 hover:text-primary transition-colors no-underline"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Site</span>
              <span className="sm:hidden">Site</span>
            </Link>
            
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-sand-950">{user.name}</p>
                <p className="text-xs text-primary">Administrator</p>
              </div>
              <div className="w-9 h-9 bg-primary-50 rounded-full flex items-center justify-center">
                <span className="text-primary font-semibold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-white border border-sand-200 shadow-sm"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="lg:hidden px-4 pb-3">
          <h1 className="text-xl font-bold text-sand-950">{getPageTitle()}</h1>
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
        <div className="p-6 pt-20 lg:pt-6 h-full flex flex-col">
          

          <nav className="flex-1 space-y-1 pt-6 md:pt-15">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all no-underline ${
                    isActive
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

          <div className="mt-8 pt-6 border-t border-sand-100 space-y-2">
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sand-600 hover:bg-sand-50 transition-all no-underline"
              onClick={() => setSidebarOpen(false)}
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Back to Site</span>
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

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-35 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="lg:ml-72 min-h-screen pt-24 lg:pt-20">
        <div className="px-4 lg:px-8 pb-8">
          {children}
        </div>
      </main>
    </div>
  );
}