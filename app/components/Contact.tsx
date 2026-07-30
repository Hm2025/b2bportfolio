"use client";

import ScrollReveal from "./ScrollReveal";
import { Download, Mail, Phone, Linkedin, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <div className="w-16 h-16 rounded-2xl bg-navy-500 flex items-center justify-center mx-auto mb-6">
            <Mail size={28} className="text-gold-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-500 mb-4">
            Let's Build MarketView's Next Growth Chapter
          </h2>
          <p className="text-navy-400 text-lg mb-10 max-w-lg mx-auto">
            I am ready to drive partnerships, revenue, and market expansion
            across Nigeria and Kenya. Let's talk.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            {/* 
              TODO: Replace href with your actual CV PDF path:
              href="/Aruna_Isah_CV.pdf"
            */}
            <a
              href="https://drive.google.com/file/d/1EMgvGrv9iz8_VexmEaQcwnGM70oaIDq0/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy-500 hover:bg-navy-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-navy-500/20 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              <Download size={20} />
              Download CV
            </a>
            <a
              href="mailto:arunaisah.dev@gmail.com?subject=MarketView%20Growth%20Lead%20Application"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-500 font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/20 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              <Mail size={20} />
              Send an Email
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <div className="flex flex-wrap items-center justify-center gap-6 text-navy-400">
            <a
              href="tel:+2348137337937"
              className="inline-flex items-center gap-2 hover:text-navy-500 transition-colors"
            >
              <Phone size={16} />
              08137337937
            </a>
            <span className="hidden sm:inline text-navy-200">|</span>
            <a
              href="mailto:arunaisah.dev@gmail.com"
              className="inline-flex items-center gap-2 hover:text-navy-500 transition-colors"
            >
              <Mail size={16} />
              arunaisah.dev@gmail.com
            </a>
            <span className="hidden sm:inline text-navy-200">|</span>
            {/* 
              TODO: Replace with your actual LinkedIn URL:
              href="https://linkedin.com/in/your-profile"
            */}
            <a
              href="#"
              className="inline-flex items-center gap-2 hover:text-navy-500 transition-colors"
            >
              <Linkedin size={16} />
              LinkedIn
              <ExternalLink size={12} className="opacity-50" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}