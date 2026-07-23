"use client";

import FadeInSection from "./FadeInSection";
import { TrendingUp, Music2, Globe, Megaphone, Handshake, ShoppingCart, ArrowRight } from "lucide-react";

const services = [
  {
    num: "01",
    icon: TrendingUp,
    title: "Strategy & Marketing",
    desc: "Positioning your venue to stand out with brand strategy, identity work, and targeted campaign planning.",
    tags: ["Brand Strategy", "Venue Positioning", "Campaign Planning"],
  },
  {
    num: "02",
    icon: Music2,
    title: "Programming & Events",
    desc: "Curating top-tier DJ talent, live entertainment, theme nights, and large-scale music festivals.",
    tags: ["DJ Booking", "Live Shows", "Theme Nights"],
  },
  {
    num: "03",
    icon: Globe,
    title: "Digital & Growth",
    desc: "Driving high-converting social media management, Google Ads, and local SEO optimizations.",
    tags: ["Social Media", "Google & Meta Ads", "Local SEO"],
  },
  {
    num: "04",
    icon: Megaphone,
    title: "PR & Influencer Campaigns",
    desc: "Connecting your brand with influential creators, media coverage, and viral offline PR activations.",
    tags: ["Influencers", "Press Release", "Creator Events"],
  },
  {
    num: "05",
    icon: Handshake,
    title: "Brand Partnerships",
    desc: "Building experiential brand sponsorships and co-branded events to maximize reach and budget.",
    tags: ["Sponsorships", "Cross-Branding", "Experiential"],
  },
  {
    num: "06",
    icon: ShoppingCart,
    title: "Aggregator Maximizer",
    desc: "Optimizing Zomato & Swiggy profiles to boost search visibility, menu conversion, and order revenue.",
    tags: ["Zomato Growth", "Swiggy Ads", "Menu Engineering"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 relative">
      {/* Decorative divider line */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <FadeInSection>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold mb-4">
              WHAT WE DO
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Complete Hospitality <span className="text-gold-gradient">Growth Services</span>
            </h2>
            <p className="text-gray-300 text-base font-normal leading-relaxed">
              Six end-to-end solutions tailored to increase footfall, enhance customer experience, and boost venue revenue.
            </p>
          </div>
        </FadeInSection>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <FadeInSection key={svc.title} delay={idx * 80}>
                <div className="clean-card p-8 flex flex-col justify-between h-full group hover:border-gold-500/40 relative">
                  
                  {/* Card Header Number Badge */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-black transition-all">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-mono font-bold text-gray-500 group-hover:text-gold-400 transition-colors">
                        {svc.num} // SERVICE
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-400 transition-colors">
                      {svc.title}
                    </h3>

                    <p className="text-sm text-gray-300 font-normal leading-relaxed mb-6">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {svc.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium text-gray-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
                        {tag}
                      </span>
                    ))}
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
