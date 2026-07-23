"use client";

import Image from "next/image";
import FadeInSection from "./FadeInSection";
import { ArrowUpRight } from "lucide-react";

const ips = [
  {
    title: "Food Festivals",
    headline: "Mumbai's First Thai & Korean Festival",
    desc: "Executed at a pocket-friendly bar and restaurant, proving that premium cultural culinary experiences can be brought to local neighborhoods across Mumbai.",
    img: "/food-fest.png",
    tag: "Culinary IP",
    stats: "Pocket-Friendly • Mass Audience",
  },
  {
    title: "Artist Collaborations",
    headline: "Global DJ Acts & Sounds Good Festival",
    desc: "Collaborations with international heavyweights like ARTBAT, Charlotte de Witte, and Sounds Good Festival — elevating local nightlife culture.",
    img: "/dj-stage.png",
    tag: "Music IP",
    stats: "Global Artists • Sold Out",
  },
  {
    title: "Large Format Events",
    headline: "Crossroads Carnival",
    desc: "Multi-day cross promotional mega carnival spanning massive crowds, partner brands, and interactive entertainment zones across Mumbai.",
    img: "/hero-crowd.png",
    tag: "Carnival IP",
    stats: "Multi-Day • Multi-Brand",
  },
];

export default function UniqueIPs() {
  return (
    <section id="ips" className="py-28 relative">
      {/* Decorative divider line */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <FadeInSection>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold mb-4">
              PROPRIETARY EXPERIENCES
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Our Signature <span className="text-gold-gradient">Event IPs</span>
            </h2>
            <p className="text-gray-300 text-base font-normal">
              &ldquo;Nightlife needs more than marketing. It needs rhythm.&rdquo;
            </p>
          </div>
        </FadeInSection>

        {/* IP Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ips.map((ip, idx) => (
            <FadeInSection key={ip.title} delay={idx * 100}>
              <div className="clean-card overflow-hidden group flex flex-col justify-between h-full hover:border-gold-500/40">
                <div>
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={ip.img}
                      alt={ip.headline}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12141D] via-transparent to-transparent opacity-90" />
                    
                    <span className="absolute top-4 left-4 text-xs font-bold text-black bg-gold-400 px-3 py-1 rounded-full shadow-md">
                      {ip.tag}
                    </span>
                  </div>

                  <div className="p-7">
                    <span className="text-xs font-semibold text-gold-400 block mb-1">{ip.title}</span>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-400 transition-colors">
                      {ip.headline}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed font-normal mb-4">
                      {ip.desc}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-gray-400">
                  <span>{ip.stats}</span>
                  <ArrowUpRight size={14} className="text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

      </div>
    </section>
  );
}
