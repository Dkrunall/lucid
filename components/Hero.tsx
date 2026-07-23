"use client";

import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* Soft Ambient Background Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[300px] sm:w-[800px] h-[200px] sm:h-[400px] bg-gold-500/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Top Tagline Badge */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles size={14} className="text-gold-400 animate-pulse flex-shrink-0" />
            <span className="text-[10px] sm:text-xs font-semibold text-gray-200 tracking-wide text-center">
              Mumbai&apos;s Premier Nightlife &amp; Hospitality Growth Agency
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15] mb-4 sm:mb-6">
            Building Culture. <br className="hidden sm:inline" />
            <span className="text-gold-gradient">Driving Footfall.</span> Powering Venues.
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto px-2">
            We partner with bars, restaurants, and nightlife venues to create unforgettable music experiences, viral marketing, and sustainable revenue growth.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-12 sm:mb-16 w-full max-w-xs sm:max-w-none mx-auto">
          <a href="#services" className="btn-primary-gold w-full sm:w-auto font-bold gap-2">
            Explore Our Services <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn-secondary-dark w-full sm:w-auto font-semibold">
            Partner With Us
          </a>
        </div>

        {/* Hero Visual Card Feature */}
        <div className="relative max-w-5xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/80">
          <div className="relative h-[280px] sm:h-[400px] md:h-[480px] w-full">
            <Image
              src="/hero-crowd.png"
              alt="Nightlife Energy"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/40 to-transparent" />
          </div>

          {/* Floating Metric Badges over Hero Image */}
          <div className="p-4 sm:absolute sm:bottom-6 sm:left-6 sm:right-6 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#090A0F]/90 sm:bg-transparent">
            {[
              { label: "Monthly Events", val: "40+", sub: "Across Mumbai" },
              { label: "Managed Venues", val: "20+", sub: "Active Clients" },
              { label: "Revenue YoY", val: "+10%", sub: "Consistent Growth" },
              { label: "Marketing Budget", val: "30L+", sub: "Managed Annually" },
            ].map((stat) => (
              <div key={stat.label} className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#090A0F]/90 backdrop-blur-xl border border-white/10 text-center sm:text-left">
                <span className="block text-xl sm:text-2xl font-extrabold text-white mb-0.5">{stat.val}</span>
                <span className="block text-[11px] sm:text-xs font-semibold text-gold-400">{stat.label}</span>
                <span className="block text-[9px] sm:text-[10px] text-gray-400">{stat.sub}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
