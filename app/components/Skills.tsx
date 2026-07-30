"use client";

import ScrollReveal from "./ScrollReveal";

const skills = [
  "B2B Sales",
  "Trade Marketing",
  "Pipeline Management",
  "Stakeholder Communication",
  "Market Data & Reporting",
  "WordPress / E-commerce",
  "Data Entry & Analysis",
  "Distributor Coordination",
  "CRM & Lead Tracking",
  "Remote Collaboration",
];

export default function SkillsStrip() {
  return (
    <section className="py-16 bg-navy-500">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-center text-white/40 text-xs font-bold uppercase tracking-widest mb-6">
            Core Competencies
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-5 py-2 bg-white/10 text-white/90 text-sm font-medium rounded-full border border-white/10 hover:bg-gold-500/20 hover:border-gold-500/30 hover:text-gold-300 transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}