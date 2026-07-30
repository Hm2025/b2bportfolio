"use client";

import ScrollReveal from "./ScrollReveal";
import { MapPin, TrendingUp, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-lg bg-navy-500 flex items-center justify-center">
              <TrendingUp size={20} className="text-gold-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy-500">
              About
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-start">
          {/* Left: Photo / visual */}
          <ScrollReveal delay={0.1}>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-navy-100 to-navy-50 border border-navy-100 flex items-center justify-center overflow-hidden">
                <img
                  src="/isah.jpeg"
                  alt="Aruna Isah"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg border border-navy-100 px-4 py-3 flex items-center gap-2">
                <MapPin size={16} className="text-gold-500" />
                <span className="text-sm font-medium text-navy-500">
                  Remote — Nigeria
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Bio text */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-navy-600 leading-relaxed">
                I am a remote-based professional with hands-on B2B sales and
                trade marketing experience at{" "}
                <span className="font-semibold text-navy-500">
                  TradeDepot
                </span>{" "}
                and{" "}
                <span className="font-semibold text-navy-500">
                  Flour Mills of Nigeria
                </span>
                .
              </p>
              <p className="text-navy-400 leading-relaxed">
                I am now transitioning into commercial growth for agri-tech
                platforms, bringing a deep understanding of distributor and
                retail coordination, market data, and on-the-ground trade
                dynamics across Nigeria. I am comfortable operating at the
                intersection of data, relationships, and revenue.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {["B2B Sales", "Trade Marketing", "Agribusiness", "Remote"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 bg-navy-500/5 text-navy-500 text-sm font-medium rounded-full border border-navy-100"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}