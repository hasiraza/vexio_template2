import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, TrendingUp, Zap, Server, ShieldCheck, Sparkles } from "lucide-react";
import { translations } from "../translations";

interface PricingProps {
  lang: "en" | "de";
  onScrollToDemo: () => void;
}

export default function Pricing({ lang, onScrollToDemo }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly");
  const t = translations[lang];

  const plans = [
    {
      id: "standard",
      name: "Standard Plan",
      nameDe: "Standard-Plan",
      tagline: "A fully managed AI agent that answers, qualifies, and books appointments.",
      taglineDe: "Ein vollverwalteter KI-Agent, der Fragen beantwortet, Leads qualifiziert und Termine bucht.",
      priceMonthly: 860,
      priceYearly: 690,
      badge: "Standard Package",
      badgeDe: "Standard-Paket",
      cta: "Start My Project",
      ctaDe: "Projekt starten",
      popular: false,
      features: [
        "1 done-for-you AI agent",
        "600 conversations / month included",
        "Knowledge base — up to 150 pages",
        "Lead capture & in-chat booking",
        "White-label widget matching your brand",
        "Website + WhatsApp channels",
        "Basic CRM database integration",
        "Built & maintained by Orizn",
        "Email support (48h corporate SLA)",
      ],
      featuresDe: [
        "1 schlüsselfertiger (DFY) KI-Agent",
        "600 Unterhaltungen / Monat inklusive",
        "Wissensdatenbank — bis zu 150 Seiten",
        "Lead-Erfassung & Terminbuchung im Chat",
        "White-Label-Widget passend zu Ihrem Design",
        "Website- & WhatsApp-Kanäle",
        "Einfache CRM-Datenbankintegration",
        "Erstellt & gewartet von Orizn",
        "E-Mail-Support (48 Std. SLA)",
      ],
      icon: Zap,
      color: "border-gray-100 bg-white",
    },
    {
      id: "pro",
      name: "Pro Managed",
      nameDe: "Pro-Manager",
      tagline: "Coordinated AI agents deployed across your channels — the default for mid-market teams.",
      taglineDe: "Koordinierte KI-Agenten auf all Ihren Kanälen — ideal für wachsende Teams.",
      priceMonthly: 1860,
      priceYearly: 1490,
      badge: "Most Recommended",
      badgeDe: "Empfohlen",
      cta: "Start My Project",
      ctaDe: "Projekt starten",
      popular: true,
      features: [
        "Up to 3 coordinated AI agents",
        "1,800 conversations / month included",
        "Knowledge base — up to 400 pages",
        "Automatic intent-based routing",
        "Fully custom conversational UI",
        "Multi-channel: Web, WhatsApp, Email",
        "Advanced CRM integration + webhooks",
        "Monthly strategy call (30 min)",
        "Real-time analytics & performance dashboard",
      ],
      featuresDe: [
        "Bis zu 3 koordinierte KI-Agenten",
        "1.800 Unterhaltungen / Monat inklusive",
        "Wissensdatenbank — bis zu 400 Seiten",
        "Automatisches Intent-basiertes Routing",
        "Vollständig anpassbares Chat-Interface",
        "Kanäle: Website, WhatsApp & E-Mail",
        "Erweiterte CRM-Integration + Webhooks",
        "Monatlicher Strategie-Call (30 Min.)",
        "Echtzeit-Analysen & Performance-Dashboard",
      ],
      icon: Sparkles,
      color: "border-[#ff6200] bg-[#ff6200]/3 relative shadow-md",
    },
    {
      id: "custom",
      name: "Custom Enterprise",
      nameDe: "Custom Enterprise",
      tagline: "SSO, signed SLA, guaranteed EU data residency, or 5,000+ conversations/month.",
      taglineDe: "SSO, unterzeichnetes SLA, garantierte EU-Datenspeicherung oder 5.000+ Unterhaltungen.",
      priceMonthly: null,
      priceYearly: null,
      badge: "Custom Plan",
      badgeDe: "Maßgeschneidert",
      cta: "Contact Us",
      ctaDe: "Vertrieb kontaktieren",
      popular: false,
      features: [
        "Unlimited custom agents",
        "Multi-brand, multi-language support",
        "Negotiated custom conversation volume",
        "Voice channel deployment",
        "SSO / SAML / SCIM directory syncing",
        "Guaranteed European Union data storage",
        "Signed EU DPA + security review",
        "Dedicated point of contact (CSM)",
        "Priority contractual SLA (24/7 support)",
      ],
      featuresDe: [
        "Unbegrenzte maßgeschneiderte Agenten",
        "Multi-Brand & Multi-Language Unterstützung",
        "Verhandeltes Gesprächsvolumen",
        "Voice-Kanal-Integration",
        "SSO / SAML / SCIM Verzeichnis-Abgleich",
        "Garantierte EU-Datenresidenz",
        "Unterzeichneter DPA + Sicherheitsprüfung",
        "Dezidierter Ansprechpartner (CSM)",
        "Schnittstellen-SLA (24/7 Express-Support)",
      ],
      icon: Server,
      color: "border-gray-100 bg-white",
    },
  ];

  return (
    <section id="pricing" className="w-full bg-slate-50 py-24 border-t border-neutral-150 relative overflow-hidden">
      <div className="absolute top-0 right-1/2 translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#ff6200]/4 rounded-full blur-[120px]" />
        <div className="absolute top-20 left-10 w-[350px] h-[350px] bg-[#ff6200]/2 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Caption and Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/5 px-3.5 py-1.5 rounded-full mb-4 inline-block">
            {t.pricingBadge}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-ink-dark mt-2">
            {t.pricingTitle}
          </h2>
          <p className="text-ink-secondary mt-4 text-base sm:text-lg">
            {t.pricingSubtitle}
          </p>

          {/* Monthly / Yearly Billing Toggle */}
          <div className="inline-flex items-center gap-1 bg-white p-1 rounded-full border border-gray-200 mt-8 shadow-3xs">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4.5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${billingPeriod === "monthly" ? "bg-ink-dark text-white" : "text-ink-secondary hover:text-ink-dark"}`}
            >
              {lang === "de" ? "Monatliche Zahlung" : "Monthly billing"}
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-4.5 py-2 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${billingPeriod === "yearly" ? "bg-ink-dark text-white" : "text-ink-secondary hover:text-ink-dark"}`}
            >
              {lang === "de" ? "Jährliche Zahlung" : "Billed yearly"}
              <span className="text-[10px] text-white font-mono bg-[#ff6200] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wide">
                -20% Save
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            
            const isFree = plan.priceMonthly === 0;
            const isCustom = plan.priceMonthly === null;
            const displayedPrice = billingPeriod === "yearly" ? plan.priceYearly : plan.priceMonthly;
            
            const planName = lang === "de" ? plan.nameDe : plan.name;
            const planTagline = lang === "de" ? plan.taglineDe : plan.tagline;
            const planCta = lang === "de" ? plan.ctaDe : plan.cta;
            const planBadge = lang === "de" ? plan.badgeDe : plan.badge;
            const planFeatures = lang === "de" ? plan.featuresDe : plan.features;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 90, damping: 14, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`flex flex-col rounded-3.5xl p-6.5 sm:p-8 border shadow-sm transition-all duration-300 hover:shadow-xl ${plan.color} ${plan.popular ? "hover:border-[#ff6200] text-ink-dark ring-2 ring-[#ff6200]/5" : "hover:border-gray-300"}`}
              >
                {/* Popular Pill badge */}
                {planBadge && (
                  <div className="flex justify-between items-center mb-5">
                    <span className={`text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full ${plan.popular ? "bg-[#ff6200] text-white" : "bg-neutral-100 text-ink-secondary"}`}>
                      {planBadge}
                    </span>
                    {plan.popular && <TrendingUp className="w-4 h-4 text-[#ff6200]" />}
                  </div>
                )}

                {/* Plan Metadata */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-2xl ${plan.popular ? "bg-[#ff6200]/10 text-[#ff6200]" : "bg-neutral-100 text-ink-dark"}`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-ink-dark">{planName}</h3>
                  </div>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed min-h-[40px] mb-6">
                  {planTagline}
                </p>

                {/* Pricing Number */}
                <div className="mb-8">
                  {isCustom ? (
                    <div className="text-3xl font-display font-medium text-ink-dark h-11.5 flex items-center">
                      {lang === "de" ? "Individuell" : "Custom Quote"}
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-1 bg-transparent h-11.5 overflow-hidden">
                      <span className="text-3xl sm:text-4.5xl font-display font-bold text-ink-dark">
                        ${displayedPrice}
                      </span>
                      <span className="text-ink-secondary text-sm font-medium">
                        /{lang === "de" ? "Monat" : "month"}
                      </span>
                    </div>
                  )}
                  <span className="text-[10.5px] font-mono uppercase tracking-wide text-ink-secondary block mt-1">
                    {isFree 
                      ? (lang === "de" ? "Dauerhaft kostenloser Testzugang" : "Free lifetime sandbox check") 
                      : isCustom 
                        ? (lang === "de" ? "Abgestimmt auf Ihre Anforderungen" : "Tailored to usage footprint") 
                        : billingPeriod === "yearly" 
                          ? (lang === "de" ? `Jährlich abgerechnet ($${(displayedPrice || 0) * 12}/Jahr)` : `Billed annually ($${(displayedPrice || 0) * 12}/yr)`) 
                          : (lang === "de" ? "Monatlich kündbar" : "Cancel anytime monthly")}
                  </span>
                </div>

                {/* Primary action CTA button */}
                <button
                  onClick={onScrollToDemo}
                  className={`w-full py-4 px-4 font-semibold text-sm rounded-full transition-all duration-300 cursor-pointer text-center block mb-8 active:scale-97 ${plan.popular ? "bg-ink-dark hover:bg-[#ff6200] text-white shadow-md hover:shadow-[#ff6200]/25" : "bg-[#f4f4f5] hover:bg-neutral-200 text-ink-dark"}`}
                >
                  {planCta}
                </button>

                {/* Features divider line */}
                <div className="h-px bg-gray-100 mb-6.5" />

                {/* Plan Spec Checklist */}
                <div className="flex-1">
                  <span className="text-[11px] font-semibold text-ink-secondary tracking-widest uppercase font-mono block mb-4.5">
                    {lang === "de" ? "ENTHALTENE FUNKTIONEN:" : "Included Capabilities:"}
                  </span>
                  <ul className="space-y-3.5">
                    {planFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[13.5px] text-ink-secondary">
                        <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Enterprise Compliance Badge Footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 bg-white border border-gray-150 rounded-2xl px-6 py-4 shadow-3xs max-w-3xl mx-auto">
            <span className="text-xs font-mono font-semibold text-ink-secondary flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              {lang === "de" ? "SOC-2 Typ II Zertifiziert" : "SOC-2 Type II Certified"}
            </span>
            <span className="text-neutral-300 shrink-0">|</span>
            <span className="text-xs font-mono font-semibold text-[#00100d] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              {lang === "de" ? "DSGVO-Konformität gesichert" : "GDPR & HIPAA Compliant Processing"}
            </span>
            <span className="text-neutral-300 shrink-0">|</span>
            <span className="text-xs font-mono font-semibold text-ink-secondary flex items-center gap-1.5 font-sans">
              99.99% Cloud Service SLA
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
