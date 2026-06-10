"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const PRODUCTS = [
  { label: "Poultry Grower Mash", href: "/products/poultry", desc: "2mm pellet for growers & layers" },
  { label: "Floating Fish Feed", href: "/products/fish", desc: "3mm feed for catfish & tilapia" },
];

const SOLUTIONS = [
  { label: "Private Label", href: "/private-label", desc: "Launch your own feed brand" },
  { label: "Become a Distributor", href: "/distributor", desc: "Build a local feed business" },
  { label: "Bulk Purchase", href: "/bulk-purchase", desc: "Direct factory pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 bg-white transition-all duration-300 ${scrolled ? "border-b border-sand-100 shadow-soft py-2" : "py-3"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center no-underline">
          <Image
            src="/logo.png"
            alt="Bulk Feed Supply Company Ltd."
            width={120}
            height={48}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-sand-600 rounded-lg hover:text-primary hover:bg-primary-50 transition-all no-underline"
            >
              {link.label}
            </Link>
          ))}
          <DropdownMenu
            label="Products"
            id="products"
            items={PRODUCTS}
            open={openDropdown === "products"}
            onEnter={() => setOpenDropdown("products")}
            onLeave={() => setOpenDropdown(null)}
          />
          <DropdownMenu
            label="Solutions"
            id="solutions"
            items={SOLUTIONS}
            open={openDropdown === "solutions"}
            onEnter={() => setOpenDropdown("solutions")}
            onLeave={() => setOpenDropdown(null)}
          />
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="text-sm font-medium text-sand-600 hover:text-primary transition-colors px-3 py-2 no-underline">
            Talk to Sales
          </Link>
          <Link href="/quote" className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-xl shadow-card transition-all no-underline">
            Request Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-sand-800 hover:bg-sand-100 border-0 bg-transparent cursor-pointer transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-sand-100 px-6 pt-4 pb-6">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 text-sm font-medium text-sand-800 hover:text-primary hover:bg-primary-50 rounded-lg transition-all no-underline"
              >
                {link.label}
              </Link>
            ))}
            <p className="text-[0.6rem] uppercase tracking-widest text-sand-600 pt-3 pb-1 px-3 m-0">Products</p>
            {PRODUCTS.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 text-sm font-medium text-sand-800 hover:text-primary hover:bg-primary-50 rounded-lg transition-all no-underline"
              >
                {p.label}
              </Link>
            ))}
            <p className="text-[0.6rem] uppercase tracking-widest text-sand-600 pt-3 pb-1 px-3 m-0">Solutions</p>
            {SOLUTIONS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 text-sm font-medium text-sand-800 hover:text-primary hover:bg-primary-50 rounded-lg transition-all no-underline"
              >
                {s.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-3 bg-primary text-white font-semibold text-sm rounded-xl no-underline"
              >
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function DropdownMenu({ label, items, open, onEnter, onLeave }: {
  label: string;
  id: string;
  items: { label: string; href: string; desc: string }[];
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <button
        className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg border-0 cursor-pointer transition-all ${
          open ? "text-primary bg-primary-50" : "text-sand-600 hover:text-primary hover:bg-primary-50"
        }`}
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-full left-0 w-64 z-50">
          {/* invisible bridge — fills the gap so mouse doesn't leave the parent */}
          <div className="h-3" />
          <div className="bg-white border border-sand-100 rounded-2xl shadow-card py-2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col px-4 py-3 hover:bg-primary-50 rounded-xl mx-1 transition-colors no-underline group"
              >
                <span className="text-sm font-medium text-sand-800 group-hover:text-primary">{item.label}</span>
                <span className="text-xs text-sand-600 mt-0.5">{item.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}