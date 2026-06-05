import React from "react";
import { ArrowUpRight, ShieldCheck, Mail, Linkedin, Youtube, Twitter } from "lucide-react";
import { translations } from "../translations";

interface FooterProps {
  lang: "en" | "de";
  onScrollToDemo: () => void;
}

export default function Footer({ lang, onScrollToDemo }: FooterProps) {
  const t = translations[lang];

  return (
    <footer id="footer" className="w-full bg-[#0a0a0a] text-white pt-20 pb-12 relative overflow-hidden">
      {/* Background radial soft light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#ff6200]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 dark-dot-grid pointer-events-none opacity-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Core Big CTA Card inside the Footer */}
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-800/80 border border-white/5 rounded-3.5xl p-8 sm:p-12 text-center max-w-4xl mx-auto mb-20 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 dark-dot-grid pointer-events-none opacity-20" />
          
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/10 border border-[#ff6200]/25 px-3.5 py-1.5 rounded-full inline-block mb-4">
            {lang === "de" ? "Interaktive Interfaces der nächsten Generation" : "Build the next generation interface"}
          </span>
          
          <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight max-w-xl mx-auto">
            {t.footerCtaTitle}
          </h3>
          
          <p className="text-neutral-400 mt-4 text-sm sm:text-[15px] max-w-sm mx-auto leading-relaxed">
            {lang === "de" 
              ? "Erhalten Sie 20 Minuten kostenlos jeden Monat. Unkomplizierte API-Schlüssel-Bereitstellung in unter 3 Minuten."
              : "Get 20 free mins every month. Fully unconstrained API endpoint key provisioning in under 3 minutes."}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onScrollToDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-3.5 bg-[#ff6200] hover:bg-[#ff6200]/90 text-white font-medium rounded-full transition-colors cursor-pointer"
            >
              {lang === "de" ? "Kostenlos registrieren" : "Sign up free"}
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="https://orizn.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white font-medium rounded-full border border-white/10 transition-colors"
            >
              {lang === "de" ? "Demo-Termin buchen" : "Book custom pilot"}
            </a>
          </div>
        </div>

        {/* Structured Sitemap Link Directory */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 border-t border-white/5 pt-16 mb-16 text-sm">
          
          {/* Product Directory */}
          <div className="flex flex-col gap-4">
            <span className="font-semibold text-neutral-400 font-display">{lang === "de" ? "Produkt" : "Product"}</span>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#demo" onClick={onScrollToDemo} className="hover:text-[#ff6200] transition-colors text-[13.5px]">{lang === "de" ? "Interaktive Avatare" : "Interactive Avatars"}</a></li>
              <li><a href="#developers" className="hover:text-[#ff6200] transition-colors text-[13.5px]">{lang === "de" ? "Entwickler-API" : "Developers API"}</a></li>
              <li><a href="#latency" className="hover:text-[#ff6200] transition-colors text-[13.5px]">{lang === "de" ? "Latenz-Spezifikation" : "Platform Benchmark"}</a></li>
              <li><a href="#pricing" className="hover:text-[#ff6200] transition-colors text-[13.5px]">{lang === "de" ? "Preismodelle" : "Pricing Models"}</a></li>
            </ul>
          </div>

          {/* Company Directory */}
          <div className="flex flex-col gap-4">
            <span className="font-semibold text-neutral-400 font-display">{lang === "de" ? "Unternehmen" : "Company"}</span>
            <ul className="space-y-2 text-neutral-400">
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">{lang === "de" ? "Über uns" : "About team"}</span></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">{lang === "de" ? "Forschungsmodelle" : "Research models"}</span></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">{lang === "de" ? "Sicherheitssysteme" : "Security systems"}</span></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">{lang === "de" ? "Karriere" : "Careers"}</span></li>
            </ul>
          </div>

          {/* Resources Directory */}
          <div className="flex flex-col gap-4">
            <span className="font-semibold text-neutral-400 font-display">{lang === "de" ? "Ressourcen" : "Resources"}</span>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="https://orizn.ai" className="hover:text-[#ff6200] transition-colors text-[13.5px]">{lang === "de" ? "Dokumentation" : "Quickstart documentation"}</a></li>
              <li><a href="https://orizn.ai" className="hover:text-[#ff6200] transition-colors text-[13.5px]">Boilerplates</a></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">Changelog</span></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">Status</span></li>
            </ul>
          </div>

          {/* Legal Directory */}
          <div className="flex flex-col gap-4">
            <span className="font-semibold text-neutral-400 font-display">Legal</span>
            <ul className="space-y-2 text-neutral-400">
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">Trust Center</span></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">AI Governance</span></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">{lang === "de" ? "Nutzungsbedingungen" : "Terms of Service"}</span></li>
              <li><span className="hover:text-[#ff6200] transition-colors text-[13.5px] cursor-pointer">{lang === "de" ? "Datenschutzrichtlinie" : "Privacy Policy"}</span></li>
            </ul>
          </div>

          {/* Contact & Socials Directory */}
          <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
            <span className="font-semibold text-neutral-400 font-display">{lang === "de" ? "Kontakt" : "Connect"}</span>
            <div className="flex items-center gap-3">
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-900 border border-white/5 rounded-full hover:text-[#ff6200] hover:border-[#ff6200] transition-all cursor-pointer">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-900 border border-white/5 rounded-full hover:text-[#ff6200] hover:border-[#ff6200] transition-all cursor-pointer">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-900 border border-white/5 rounded-full hover:text-[#ff6200] hover:border-[#ff6200] transition-all cursor-pointer">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
            <a href="mailto:info@orzin.ai" className="text-xs text-neutral-400 hover:text-[#ff6200] flex items-center gap-1.5 mt-2">
              <Mail className="w-3.5 h-3.5" />
              info@orzin.ai
            </a>
          </div>

        </div>

        {/* Corporate bottom credit section */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <p>© 2026 Orizn Labs Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-green-500 font-semibold bg-green-500/10 px-2 py-0.5 rounded">
              <ShieldCheck className="w-3.5 h-3.5" />
              {lang === "de" ? "DSGVO-KONFORM" : "HIPAA COMPLIANT"}
            </span>
            <span className="bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded text-[10px]">
              SOC 2 CERTIFIED
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
