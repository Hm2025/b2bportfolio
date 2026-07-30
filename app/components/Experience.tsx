"use client";

import ScrollReveal from "./ScrollReveal";
import { Building, Calendar, MapPin } from "lucide-react";

const jobs = [
  {
    company: "TradeDepot",
    role: "B2B Sales & Data Associate",
    type: "Remote",
    date: "Feb 2022 – Oct 2023",
    bullets: [
      "Managed B2B sales cycles for retail and distributor clients, consistently meeting and exceeding monthly revenue targets.",
      "Leveraged sales data and CRM insights to identify high-potential accounts and optimize territory coverage.",
      "Built strong relationships with FMCG distributors and retail chains, coordinating trade promotions and stock replenishment workflows.",
    ],
  },
  {
    company: "Flour Mills of Nigeria",
    role: "Trade Marketing Associate",
    type: "Remote",
    date: "Mar 2024 – Oct 2025",
    bullets: [
      "Designed and executed trade marketing campaigns targeting distributors and retail partners across multiple regions.",
      "Coordinated with sales teams to align promotional activity with market demand and seasonal buying patterns.",
      "Tracked campaign performance using market data, refining strategies to improve ROI and partner engagement.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-navy-500 flex items-center justify-center">
              <Building size={20} className="text-gold-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy-500">
              Experience
            </h2>
          </div>
          <p className="text-navy-400 mb-12 max-w-xl">
            Two roles that shaped my understanding of B2B sales, trade
            marketing, and the Nigerian distribution landscape.
          </p>
        </ScrollReveal>

        <div className="space-y-8">
          {jobs.map((job, i) => (
            <ScrollReveal key={job.company} delay={i * 0.15}>
              <div className="bg-white rounded-2xl p-8 border border-navy-100/50 hover:shadow-lg hover:shadow-navy-500/5 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-navy-500">
                      {job.company}
                    </h3>
                    <p className="text-navy-400 font-medium">{job.role}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-navy-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} />
                      {job.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} />
                      {job.type}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {job.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-navy-400 text-sm leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 flex-shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}