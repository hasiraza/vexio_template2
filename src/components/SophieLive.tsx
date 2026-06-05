import React from "react";
import { Check, ShieldCheck, Mail, Calendar, HelpCircle, Activity, Globe, HeartHandshake, Lock, Compass } from "lucide-react";

interface EnterpriseFeature {
  title: string;
  titleDe: string;
  desc: string;
  descDe: string;
  icon: any;
}

export default function SophieLive({ lang }: { lang: "en" | "de" }) {
  const features: EnterpriseFeature[] = [
    {
      title: "Enterprise-Grade Security",
      titleDe: "Sicherheitsstandards für Konzerne",
      desc: "Full SOC-2 Type II audit certifications. Data is encrypted in transit and at rest using AES-256 protocols.",
      descDe: "Vollständige SOC-2 Typ II Audits. Alle Datenübertragungen werden verschlüsselt gespeichert (AES-256).",
      icon: Lock
    },
    {
      title: "GDPR Compliant Architecture",
      titleDe: "Strikte DSGVO-Konformität",
      desc: "Isolated European server instances. Zero data leaks, zero AI telemetry shared with third-party networks.",
      descDe: "Ausschließliche Speicherung in zertifizierten Rechenzentren der EU. Keine Datenweitergaben an externe LLMs.",
      icon: ShieldCheck
    },
    {
      title: "Multi-Language Autopilot",
      titleDe: "Mehrsprachiger Autopilot",
      desc: "Supports native, accurate conversations in over 24+ languages with automatic tone and dialect calibration.",
      descDe: "Unterstützt nahtlose Interaktionen in über 24 Sprachen mit automatischer Lokalisierung.",
      icon: Globe
    },
    {
      title: "Continuous Verification Logs",
      titleDe: "Verifikations-Protokolle",
      desc: "Real-time verification structures validate factual accuracy of every RAG response to prevent hallucinations.",
      descDe: "Automatisches Verifizieren aller Textentwürfe vor dem Versand schützt vor falschen Zusagen.",
      icon: Activity
    },
    {
      title: "Dedicated Systems Engineer",
      titleDe: "Dedizierter Projekt-Support",
      desc: "You receive a designated enterprise engineer to oversee system design, testing, API mapping, and training.",
      descDe: "Ein fester Ansprechpartner übernimmt die Architektur, Anbindung und Feinabstimmung lhrer Agenten.",
      icon: Compass
    },
    {
      title: "24/7 Premium SLAs",
      titleDe: "SLA-Garantien (24/7 Support)",
      desc: "Guaranteed critical resolution response times under 30 minutes, backed by fully legally-binding SLA terms.",
      descDe: "Garantierte Ticket-Bearbeitungszeit von unter 30 Minuten für geschäftskritische Systemfragen.",
      icon: HeartHandshake
    }
  ];

  return (
    <section id="enterprise" className="w-full bg-[#121212] py-24 relative overflow-hidden text-white">
      {/* Immersive Dark Dot Grid Background */}
      <div className="absolute inset-0 dark-dot-grid pointer-events-none opacity-25" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Topic Header with dark themes */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/10 border border-[#ff6200]/15 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            {lang === "de" ? "Enterprise Hub" : "Enterprise Grade"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-4 font-display">
            {lang === "de" ? "Bereit für höchste Enterprise-Anforderungen" : "Built for enterprise requirements"}
          </h2>
          <p className="text-neutral-400 mt-4 text-base sm:text-lg">
            {lang === "de"
              ? "Höchste Sicherheitsstufe, unbegrenzte Skalierbarkeit und rechtsverbindliche Support-Zusagen für wachsende Unternehmen."
              : "Enterprise-grade safety layers, modular scalability, and legally-backed support guidelines designed for mid-market leaders."}
          </p>
        </div>

        {/* Feature Grid items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, key) => {
            const Icon = f.icon;
            return (
              <div key={key} className="bg-[#1a1a1a]/80 border border-white/5 rounded-3xl p-6.5 hover:border-[#ff6200]/40 transition-all duration-300">
                <div className="p-3 bg-white/5 rounded-2xl w-fit text-[#ff6200] mb-5 border border-white/5">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="font-semibold text-lg text-white mb-2 font-display">
                  {lang === "de" ? f.titleDe : f.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed font-normal">
                  {lang === "de" ? f.descDe : f.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Big Bottom Action box */}
        <div className="mt-20 border border-white/10 rounded-3.5xl p-8 sm:p-12 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-[#121212] to-[#121212] text-center max-w-5xl mx-auto">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[#ff6200]/10 rounded-full blur-[80px]" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white mb-4 font-display">
              {lang === "de" ? "Möchten Sie Ihren KI-Agenten planen?" : "Ready to design your custom AI agent?"}
            </h3>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-8">
              {lang === "de"
                ? "Buchen Sie Ihr kostenloses Strategiegespräch. Wir klären Machbarkeit, Integrationen und Kosten für Ihr Projekt in 15 Minuten."
                : "Schedule a free 15-minute consultation call. We will discuss feasibility, data requirements, and deployment timelines."}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#ff6200] hover:bg-[#e05600] text-white font-semibold rounded-full shadow-lg h-12 text-sm cursor-pointer transition-all"
              >
                <Calendar className="w-4 h-4" />
                {lang === "de" ? "Discovery Call vereinbaren" : "Schedule Discovery Call"}
              </button>
              
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full border border-white/10 h-12 text-sm cursor-pointer transition-all"
              >
                <Mail className="w-4 h-4" />
                {lang === "de" ? "Anfrage per E-Mail" : "Send Inbound Message"}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
