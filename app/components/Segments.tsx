"use client";

import ScrollReveal from "./ScrollReveal";
import { Sprout, Truck, HeartHandshake, Globe } from "lucide-react";

const segments = [
  {
    icon: Sprout,
    title: "SME Agribusinesses",
    description:
      "Small-to-midscale farms and aggregators seeking data-driven pricing, supply chain visibility, and market access.",
    priority: "Nigeria First",
  },
  {
    icon: Truck,
    title: "Mid-Size Distributors",
    description:
      "Regional players managing bulk commodities who need real-time market intelligence and demand forecasting.",
    priority: "Nigeria First",
  },
  {
    icon: HeartHandshake,
    title: "Donor & NGO-Adjacent Programs",
    description:
      "Development-funded initiatives requiring transparent data reporting and partner ecosystems.",
    priority: "Nigeria First",
  },
  {
    icon: Globe,
    title: "Kenya Expansion Pipeline",
    description:
      "Replicate Nigeria learnings with East African agri-SMEs and regional distributor networks as a Phase 2 priority.",
    priority: "Phase 2",
  },
];

export default function Segments() {
  return (
    <section id="segments" className="py-24 md:py-32 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-navy-500 flex items-center justify-center">
              <Globe size={20} className="text-gold-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy-500">
              Market Segments I'd Prioritize
            </h2>
          </div>
          <p className="text-navy-400 mb-12 max-w-xl">
            A phased go-to-market approach: prove the model in Nigeria, then
            scale into Kenya.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {segments.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="flex gap-5 bg-white rounded-xl p-6 border border-navy-100/50 hover:shadow-md transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-navy-500/5 flex items-center justify-center flex-shrink-0">
                  <item.icon size={22} className="text-gold-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-navy-500">
                      {item.title}
                    </h3>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        item.priority === "Phase 2"
                          ? "bg-navy-100 text-navy-500"
                          : "bg-gold-500/10 text-gold-700"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </div>
                  <p className="text-sm text-navy-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}