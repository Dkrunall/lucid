"use client";

import FadeInSection from "./FadeInSection";
import { Compass, Zap, Target, Award, CheckCircle2, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <FadeInSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block mb-2">
              WHO WE ARE
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              A Complete <span className="text-gold-gradient">Hospitality Partner</span>
            </h2>
            <p className="text-gray-300 text-base font-normal">
              Not just promoters. Operators who understand the floor and drive venue economics.
            </p>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Mission Card */}
          <div className="lg:col-span-5 clean-card p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold">
                <CheckCircle2 size={14} /> Hospitality Growth Company
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Building experiences that <span className="text-gold-gradient">bring people in</span> and keep them coming back.
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed font-normal">
                Lucid Nightlife &amp; Entertainment works with bars, restaurants, hotels, and nightlife hubs across Mumbai to engineer experiences that build real culture and sustainable long-term revenue.
              </p>
            </div>

            <div className="pt-8 border-t border-white/10 mt-8 flex items-center justify-between text-xs font-semibold text-gray-400">
              <span>MUMBAI, INDIA</span>
              <a href="#services" className="text-gold-400 hover:text-white flex items-center gap-1 transition-colors">
                Our Services <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Core Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Compass,
                title: "Venue Positioning",
                desc: "Crafting distinct venue personalities that stand out in crowded nightlife markets.",
              },
              {
                icon: Zap,
                title: "Artist Programming",
                desc: "Bringing top-tier international & domestic talent for high-octane nights.",
              },
              {
                icon: Target,
                title: "Data-Driven ROI",
                desc: "Measurable marketing campaigns, digital optimization, and revenue growth.",
              },
              {
                icon: Award,
                title: "20+ Venues",
                desc: "Managing over 40+ curated events each month with consistent YoY growth.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeInSection key={item.title} delay={idx * 80}>
                  <div className="clean-card p-6 h-full flex flex-col justify-between group hover:border-gold-500/40">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-4 group-hover:bg-gold-500 group-hover:text-black transition-all">
                        <Icon size={20} />
                      </div>

                      <h4 className="text-lg font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
                        {item.title}
                      </h4>

                      <p className="text-xs text-gray-300 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
