"use client";

import ScrollReveal from "./ScrollReveal";
import { Search, Users, Target } from "lucide-react";

const phases = [
  {
    icon: Search,
    days: "Days 1 – 30",
    title: "Onboarding",
    description:
      "Immerse in MarketView's product, pipeline, and existing partner base. Map the current sales process, CRM data, and key stakeholder relationships. Shadow customer success and product teams to understand user pain points.",
  },
  {
    icon: Users,
    days: "Days 31 – 60",
    title: "Outreach",
    description:
      "Activate my network — warm introductions to IITA, NAERLS, and distributor contacts. Run first product demos and discovery calls. Build a qualified pipeline of 15–20 prospects across Nigeria.",
  },
  {
    icon: Target,
    days: "Days 61 – 90",
    title: "Conversion",
    description:
      "Close the first 2–3 partnerships. Deliver the first monthly workshop or webinar for prospects. Document playbooks and begin scoping Kenya market entry with the leadership team.",
  },
];

export default function Timeline() {
  return (
    <section id="approach" className="py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-navy-500 flex items-center justify-center">
              <Target size={20} className="text-gold-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy-500">
              My First 90 Days
            </h2>
          </div>
          <p className="text-navy-400 mb-14 max-w-xl">
            A clear, phased plan to get up to speed and start delivering
            partnerships fast.
          </p>
        </ScrollReveal>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-[60px] left-[16%] right-[16%] h-0.5 bg-navy-100" />

            <div className="grid grid-cols-3 gap-8">
              {phases.map((phase, i) => (
                <ScrollReveal key={phase.days} delay={i * 0.15}>
                  <div className="text-center">
                    {/* Icon + marker */}
                    <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy-500 mb-6 shadow-lg shadow-navy-500/20">
                      <phase.icon size={26} className="text-gold-400" />
                      {/* Dot on line */}
                      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-gold-500 rounded-full border-2 border-white" />
                    </div>

                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold-600 mb-2">
                      {phase.days}
                    </span>
                    <h3 className="text-xl font-bold text-navy-500 mb-3">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-navy-400 leading-relaxed max-w-xs mx-auto">
                      {phase.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden">
          <div className="relative pl-8">
            <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-navy-100" />
            {phases.map((phase, i) => (
              <ScrollReveal key={phase.days} delay={i * 0.1}>
                <div className="relative pb-10 last:pb-0">
                  {/* Marker */}
                  <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-navy-500 flex items-center justify-center shadow-md">
                    <phase.icon size={18} className="text-gold-400" />
                  </div>
                  <div className="pl-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                      {phase.days}
                    </span>
                    <h3 className="text-lg font-bold text-navy-500 mt-1 mb-2">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-navy-400 leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}