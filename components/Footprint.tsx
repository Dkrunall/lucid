"use client";

import FadeInSection from "./FadeInSection";
import { Calendar, TrendingUp, Building, DollarSign } from "lucide-react";

const stats = [
  {
    icon: Calendar,
    val: "40+",
    unit: "Events / Month",
    title: "Monthly Activations",
    desc: "Seamless execution of high-octane events across Mumbai's top venues.",
  },
  {
    icon: TrendingUp,
    val: "+10%",
    unit: "Revenue YoY",
    title: "Consistent Revenue",
    desc: "Direct measurable increase in venue sales and customer retention.",
  },
  {
    icon: Building,
    val: "20+",
    unit: "Venues Managed",
    title: "Active Partners",
    desc: "Bars, luxury lounges, and nightlife destinations trust Lucid.",
  },
  {
    icon: DollarSign,
    val: "30L+",
    unit: "Annual Budget",
    title: "Marketing Capital",
    desc: "Optimized marketing budgets delivering high return on ad spend.",
  },
];

export default function Footprint() {
  return (
    <section id="footprint" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <FadeInSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block mb-2">
              OUR FOOTPRINT
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Numbers That <span className="text-gold-gradient">Speak</span>
            </h2>
            <p className="text-gray-300 text-base font-normal">
              The goal is simple — keep the venue alive and buzzing always.
            </p>
          </div>
        </FadeInSection>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <FadeInSection key={stat.title} delay={idx * 80}>
                <div className="clean-card p-6 flex flex-col justify-between h-full group hover:border-gold-500/40">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-semibold text-gray-400 bg-white/5 px-2.5 py-1 rounded-full">
                        {stat.unit}
                      </span>
                    </div>

                    <div className="text-4xl font-extrabold text-white mb-2 group-hover:text-gold-400 transition-colors">
                      {stat.val}
                    </div>

                    <h3 className="text-base font-bold text-white mb-2">
                      {stat.title}
                    </h3>

                    <p className="text-xs text-gray-300 leading-relaxed font-normal">
                      {stat.desc}
                    </p>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>

      </div>
    </section>
  );
}
