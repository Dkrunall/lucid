"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Impact", href: "#footprint" },
  { label: "Team", href: "#team" },
  { label: "IPs", href: "#ips" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-8 py-3 sm:py-4 transition-all duration-300">
        <nav
          className={`max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full transition-all duration-300 flex items-center justify-between ${
            scrolled
              ? "bg-[#090A0F]/90 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50"
              : "bg-white/[0.04] backdrop-blur-md border border-white/10"
          }`}
        >
          {/* Logo */}
          <Link href="#hero" className="relative w-28 sm:w-36 h-8 sm:h-9 flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Lucid Entertainment"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-gold-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="#contact" className="btn-primary-gold !py-2 !px-4 text-xs font-bold gap-2">
              Let&apos;s Talk <ArrowRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-200 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#090A0F]/98 backdrop-blur-2xl flex flex-col justify-center px-8 space-y-6 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-bold text-white hover:text-gold-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary-gold text-center py-3.5 text-sm font-bold"
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </>
  );
}
