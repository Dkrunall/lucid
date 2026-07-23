"use client";

import FadeInSection from "./FadeInSection";
import { Music, Award, Sparkles } from "lucide-react";

const team = [
  {
    name: "Nitin Babli",
    role: "CEO / FOUNDER",
    experience: "10+ Yrs Nightlife & DJ • 3+ Yrs Marketing",
    bio: "Nitin brings over a decade of deep nightlife experience as an active DJ alongside 3+ years in hospitality marketing, combining authentic music culture with commercial venue growth.",
    skills: ["DJ Culture & Programming", "Venue Growth Strategy", "Hospitality Marketing"],
  },
  {
    name: "Aamer Shaikh",
    role: "COO / CO-FOUNDER",
    experience: "7+ Yrs Hospitality & Production",
    bio: "Aamer Shaikh leads creative concepts, brand partnerships, and large-scale event production to build distinctive, high-converting hospitality experiences across Mumbai.",
    skills: ["Event Production", "Brand Partnerships", "Creative Concepts"],
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <FadeInSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block mb-2">
              THE FOUNDERS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Built by People Who <span className="text-gold-gradient">Live It</span>
            </h2>
            <p className="text-gray-300 text-base font-normal">
              Hospitality, Nightlife &amp; Entertainment — it&apos;s not just our business, it&apos;s our culture.
            </p>
          </div>
        </FadeInSection>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, idx) => (
            <FadeInSection key={member.name} delay={idx * 100}>
              <div className="clean-card p-8 flex flex-col justify-between h-full group hover:border-gold-500/40">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center font-bold text-xl text-gold-400">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span className="text-xs font-semibold text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/30">
                      {member.role}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-gold-400 transition-colors">
                    {member.name}
                  </h3>

                  <p className="text-xs font-medium text-gray-400 mb-4">
                    {member.experience}
                  </p>

                  <p className="text-sm text-gray-300 leading-relaxed font-normal mb-6">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <span className="text-xs font-semibold text-gray-400 block mb-3 uppercase tracking-wider">
                    SPECIALTIES
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span key={skill} className="text-xs font-medium text-gray-300 bg-white/5 px-2.5 py-1 rounded-lg">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

      </div>
    </section>
  );
}
