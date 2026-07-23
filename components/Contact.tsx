"use client";

import { useState } from "react";
import FadeInSection from "./FadeInSection";
import { Phone, Mail, Globe, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", venue: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: "", email: "", venue: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <FadeInSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block mb-2">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Let&apos;s Build <span className="text-gold-gradient">Something Electric</span>
            </h2>
            <p className="text-gray-300 text-base font-normal">
              Ready to turn your venue into a destination? Reach out directly to our founding team.
            </p>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="clean-card p-8">
              <h3 className="text-2xl font-bold text-white mb-3">
                Contact Information
              </h3>
              <p className="text-sm text-gray-300 font-normal leading-relaxed mb-6">
                Through programming, storytelling, partnerships, and consistent marketing — we turn venues into destinations.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: Phone,
                    label: "Call Us",
                    val: "+91 9819995554",
                    href: "tel:+919819995554",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    val: "lucidentertainmentindia@gmail.com",
                    href: "mailto:lucidentertainmentindia@gmail.com",
                  },
                  {
                    icon: Globe,
                    label: "Website",
                    val: "lucidhospitality.in",
                    href: "https://lucidhospitality.in",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold-500/40 hover:bg-white/10 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-black transition-colors">
                        <Icon size={18} />
                      </div>
                      <div>
                        <span className="text-xs text-gray-400 block">{item.label}</span>
                        <span className="text-sm font-semibold text-white group-hover:text-gold-400 transition-colors">
                          {item.val}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="clean-card p-8 sm:p-10 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                Send Us a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">YOUR NAME *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:bg-white/10 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:bg-white/10 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">VENUE / BRAND NAME</label>
                <input
                  type="text"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  placeholder="Your venue or brand name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:bg-white/10 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">MESSAGE *</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your venue requirements or upcoming events..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:bg-white/10 transition-colors resize-none"
                />
              </div>

              <button type="submit" className="btn-primary-gold w-full py-4 text-sm font-bold gap-2">
                {submitted ? (
                  <>
                    <CheckCircle2 size={18} /> Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
