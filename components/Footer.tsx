"use client";

import Image from "next/image";
import { Phone, Mail, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Footprint", href: "#footprint" },
  { label: "Team", href: "#team" },
  { label: "IPs", href: "#ips" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Floating Glassmorphic Footer Pill Container */}
        <div className="clean-card p-8 sm:p-12 relative overflow-hidden">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-10 pb-10 border-b border-white/10">
            {/* Left Brand */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative w-36 h-10">
                <Image
                  src="/logo.png"
                  alt="Lucid Entertainment"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <p className="text-sm text-gray-300 font-normal leading-relaxed max-w-sm">
                Building Culture. Driving Footfall. Powering Hospitality. Mumbai&apos;s premier nightlife growth partner.
              </p>
            </div>

            {/* Middle Links */}
            <div className="md:col-span-4">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block mb-4">
                QUICK NAVIGATION
              </span>
              <div className="grid grid-cols-2 gap-2 text-sm font-medium text-gray-300">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="hover:text-gold-400 transition-colors py-1"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Contact Quick Action */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block mb-4">
                CONTACT US
              </span>
              <a
                href="tel:+919819995554"
                className="flex items-center gap-3 text-sm text-gray-300 hover:text-gold-400 transition-colors"
              >
                <Phone size={16} className="text-gold-400" /> +91 9819995554
              </a>
              <a
                href="mailto:lucidentertainmentindia@gmail.com"
                className="flex items-center gap-3 text-xs text-gray-300 hover:text-gold-400 transition-colors break-all"
              >
                <Mail size={16} className="text-gold-400 flex-shrink-0" /> lucidentertainmentindia@gmail.com
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-400">
            <p>© {new Date().getFullYear()} Lucid Nightlife &amp; Entertainment LLP. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Crafted for Mumbai hospitality <ArrowUpRight size={14} className="text-gold-400" />
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}
