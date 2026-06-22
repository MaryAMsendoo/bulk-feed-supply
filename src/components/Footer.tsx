"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaFacebook, FaLinkedin, FaInstagram, FaXTwitter, FaTiktok } from "react-icons/fa6";
import Image from "next/image";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const SOLUTIONS = [
  { label: "Private Label", href: "/private-label" },
  { label: "Become a Distributor", href: "/distributor" },
  { label: "Request a Quote", href: "/quote" },
];

const PRODUCTS = [
  { label: "Poultry Grower Mash", href: "/products/poultry" },
  { label: "Floating Fish Feed", href: "/products/fish" },
];

const SOCIALS = [
  { icon: FaFacebook,  href: "#",                                   label: "Facebook"    },
  { icon: FaXTwitter,  href: "#",                                   label: "X (Twitter)" },
  { icon: FaLinkedin,  href: "#",                                   label: "LinkedIn"    },
  { icon: FaInstagram, href: "#",                                   label: "Instagram"   },
  { icon: FaTiktok,    href: "#",                                   label: "TikTok"      },
];

const CONTACT_LINKS = [
  { icon: Mail,  href: "mailto:bulkfeeds@manufacturing.com", label: "Email"  },
  { icon: Phone, href: "tel:+2341234567890",                 label: "Phone"  },
];

export default function Footer() {
  const pathname = usePathname();

  const isQuotePage  = pathname === "/quote";
  const isDashboard  = pathname?.startsWith("/dashboard");

  const filteredSolutions = (isQuotePage || isDashboard)
    ? SOLUTIONS.filter((l) => l.href !== "/quote")
    : SOLUTIONS;

  return (
    <footer className="bg-sand-950 text-sand-600">

      {/* ── CTA Strip ── */}
      {!isQuotePage && !isDashboard && (
        <div className="bg-primary-dark border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold text-lg m-0">Ready to place an order?</p>
              <p className="text-primary-light text-sm mt-1 mb-0">Get an ex-factory quote within 24 hours.</p>
            </div>
            <Link
              href="/quote"
              className="px-6 py-3 bg-accent hover:bg-accent-dark text-sand-950 font-bold text-sm rounded-xl transition-all no-underline whitespace-nowrap"
            >
              Request a Quote →
            </Link>
          </div>
        </div>
      )}

      {/* ── Main Grid ── */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 no-underline">
              <div className="w-full h-auto rounded-xl flex justify-start pb-4 shrink-0">
                <Image src="/logo.png" alt="Bulk Feed Supply Logo" width={100} height={36} />
              </div>
            </Link>

            <p className="text-sm text-sand-600 leading-relaxed max-w-xs mb-6">
              Industrial feed manufacturing and private label solutions for commercial farms,
              distributors, and feed entrepreneurs across Nigeria.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mb-4">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-primary flex items-center justify-center transition-colors no-underline"
                >
                  <Icon className="w-3.5 h-3.5 text-sand-600" />
                </a>
              ))}
            </div>

            {/* Email + Phone as icon buttons */}
            <div className="flex gap-3">
              {CONTACT_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_self"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-primary flex items-center justify-center transition-colors no-underline"
                >
                  <Icon className="w-3.5 h-3.5 text-sand-600" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-[0.7rem] font-semibold tracking-widest uppercase mb-4 mt-0">
              Company
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sand-600 hover:text-primary-light transition-colors no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions + Products */}
          <div>
            <h4 className="text-white text-[0.7rem] font-semibold tracking-widest uppercase mb-4 mt-0">
              Solutions
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5 mb-6">
              {filteredSolutions.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sand-600 hover:text-primary-light transition-colors no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-white text-[0.7rem] font-semibold tracking-widest uppercase mb-4 mt-0">
              Products
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              {PRODUCTS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sand-600 hover:text-primary-light transition-colors no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-[0.7rem] font-semibold tracking-widest uppercase mb-4 mt-0">
              Contact
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li className="flex gap-2.5">
                <MapPin className="w-4 h-4 text-primary-light shrink-0 mt-0.5" />
                <span className="text-sm text-sand-600 leading-relaxed">
                  Industrial Layout, Naka Road,<br />
                  Makurdi, Benue State, Nigeria
                </span>
              </li>

              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-primary-light shrink-0" />
                <a
                  href="tel:+2341234567890"
                  className="text-sm text-sand-600 hover:text-primary-light transition-colors no-underline"
                >
                  +234 (0) 123 456 7890
                </a>
              </li>

              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-primary-light shrink-0" />
                <a
                  href="mailto:bulkfeeds@manufacturing.com"
                  target="_self"
                  className="text-sm text-primary-light hover:text-white transition-colors no-underline"
                >
                  bulkfeeds@manufacturing.com
                </a>
              </li>

              <li className="flex gap-2.5 items-center">
                <Clock className="w-4 h-4 text-primary-light shrink-0" />
                <span className="text-sm text-sand-600">Mon – Sat, 8am – 4pm</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap justify-between items-center gap-2 text-xs text-sand-600/50">
          <p className="m-0">
            © {new Date().getFullYear()} Bulk Feed Supply Company Ltd. All rights reserved.
          </p>
        </div>
      </div>

    </footer>
  );
}