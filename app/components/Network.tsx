"use client";

import ScrollReveal from "./ScrollReveal";
import { Network, Building2, Store, Leaf } from "lucide-react";

const networks = [
  {
    icon: Leaf,
    title: "IITA",
    subtitle: "International Institute of Tropical Agriculture",
    description:
      "Research and extension partnerships for farmer-facing data products and field-level validation.",
  },
  {
    icon: Building2,
    title: "NAERLS",
    subtitle: "National Agricultural Extension & Research Liaison Services",
    description:
      "Government-adjacent channels for B2G outreach and policy-aligned agricultural programs.",
  },
  {
    icon: Store,
    title: "Distributor & Retail Contacts",
    subtitle: "Built through Flour Mills & TradeDepot",
    description:
      "Established relationships with mid-size distributors, FMCG retailers, and trade coordinators across key Nigerian markets.",
  },
];

export default function NetworkSection() {
  return (
    <section id="network" className="py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-navy-500 flex items-center justify-center">
              <Network size={20} className="text-gold-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy-500">
              Network I'd Leverage
            </h2>
          </div>
          <p className="text-navy-400 mb-12 max-w-xl">
            A blend of institutional research bodies and hard-won trade
            relationships I can activate from day one.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {networks.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="group h-full bg-cream rounded-2xl p-8 border border-navy-100/50 hover:border-gold-500/30 hover:shadow-lg hover:shadow-gold-500/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-navy-500/5 flex items-center justify-center mb-5 group-hover:bg-gold-500/10 transition-colors">
                  <item.icon
                    size={24}
                    className="text-navy-400 group-hover:text-gold-500 transition-colors"
                  />
                </div>
                <h3 className="text-lg font-semibold text-navy-500 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gold-600 font-medium uppercase tracking-wider mb-3">
                  {item.subtitle}
                </p>
                <p className="text-sm text-navy-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}