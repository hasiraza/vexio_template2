import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQSectionProps {
  lang: "en" | "de";
}

export default function FAQSection({ lang }: FAQSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqItems = [
    {
      q: lang === "de" 
        ? "Warum ab 690 USD/Monat, wenn andere Tools 29 USD kosten?" 
        : "Why USD 690+/mo when there are tools for USD 29/mo?",
      a: lang === "de"
        ? "Tools für 29 USD/Monat erfordern, dass Sie den Chatbot selbst erstellen, trainieren und warten. Vexio AI ist ein schlüsselfertiger Komplettservice – vom Design bis zur Bereitstellung, einschließlich laufender Optimierung und Support. Ihr Team muss die Technologie nie anfassen. Jeder Agent wird individuell mit einer zu Ihrer Marke passenden Chatbotoberfläche gestaltet – keine generische Vorlage. Die meisten unserer Kunden sehen bereits in den ersten 90 Tagen einen Return on Investment."
        : "Tools at USD 29/mo require you to build, train, and maintain the chatbot yourself. Vexio AI is a fully managed service — from design to deployment, including ongoing optimization and support. Your team never has to touch the technology. Every agent is custom-designed with a chat interface that matches your brand — not a generic template. Most of our clients see a return on investment within the first 90 days."
    },
    {
      q: lang === "de" 
        ? "Wie funktioniert der Start?" 
        : "How does getting started work?",
      a: lang === "de"
        ? "Nachdem Sie Kontakt aufgenommen haben, vereinbaren wir ein 45-minütiges Beratungsgespräch, um Ihr Unternehmen, Ihre Tonalität und Ihre Meilensteine zu verstehen. Sie zahlen die Einrichtungsgebühr (entfällt bei Jahresplänen oder 50% Anzahlung bei vierteljährlicher Vorauszahlung). Ihr KI-Agent wird innerhalb von 2 bis 4 Wochen entworfen, trainiert und getestet. Das Monatsabonnement startet erst, wenn Ihr Agent in Produktion live geht – Sie zahlen also nie für einen inaktiven Agenten."
        : "After you get in touch, we schedule a 45-minute discovery call to understand your business, your tone, and your goals. You pay the deployment fee (waived on annual plans, or 50% upfront on quarterly prepay). Your AI agent is designed, trained, and tested over 2 to 4 weeks. The monthly subscription only starts once your agent is live in production — you never pay for an agent that isn't active yet."
    },
    {
      q: lang === "de" 
        ? "Gibt es eine kostenlose Testphase?" 
        : "Is there a free trial?",
      a: lang === "de"
        ? "Nein, und das ist bewusste Absicht. Ein maßgeschneiderter Service kann nicht wie eine Selbstbedienungsoftware 'getestet' werden – wir entwerfen, trainieren und stellen Ihren Agenten in 2 bis 4 Wochen bereit. Stattdessen sind alle unsere Pläne ohne vertragliche Bindung: Sie zahlen die Einrichtungsgebühr und den ersten Monat, Ihr Agent geht mit Ihren realen Daten live, und Sie entscheiden frei über die Fortsetzung nach 30 Tagen. Bei Standard und Pro garantieren wir unbegrenzte Korrekturen im ersten Monat, bei Jahresplänen entfällt die Einrichtungsgebühr gänzlich. Null Risiko, null langfristige Bindung."
        : "No, and that's by design. A custom managed service can't be \"tried\" like self-service software — we design, train, and deploy your agent over 2 to 4 weeks. Instead, all our plans work with no commitment: you pay the deployment fee and first month, your agent goes live with your real data, and you decide freely whether to continue after 30 days. On both Standard and Pro, we guarantee unlimited iterations during that first month, and the setup fee is waived on annual plans. Zero risk, zero commitment beyond the first month."
    },
    {
      q: lang === "de" 
        ? "Ist das Chatbot-Design anpassbar?" 
        : "Is the chatbot design customizable?",
      a: lang === "de"
        ? "Jeder Agent wird mit einem exakt auf Ihre Marke zugeschnittenen Design geliefert: Farben, Avatar, Tonalität und bei Pro ein vollkommen individuelles Interface. Da wir die vollständige Kontrolle über Design und Backend der Agenten besitzen, gibt es keine ästhetischen oder funktionalen Kompromisse."
        : "Every agent ships with a design tailored to your brand: colors, avatar, tone of voice, and on Pro, a fully custom conversational interface. Unlike generic solutions, we have full control over both the design and backend of your agents — no aesthetic or functional compromises."
    },
    {
      q: lang === "de" 
        ? "Sind meine Daten sicher?" 
        : "Is my data secure?",
      a: lang === "de"
        ? "Ihre Daten werden verschlüsselt in der Europäischen Union gespeichert – Datenbank (Neon, EU) und die KI-Engine (Botpress, EU), geschützt in Transit und im Ruhezustand. Der Applikations-Server (Vercel) läuft je nach Nutzerstandort in EU- und US-Regionen, geschützt durch Standardvertragsklauseln. Vexio AI Ltd ist im kanadischen British Columbia registriert (anerkanntes angemessenes Datenschutzniveau der EU für PIPEDA). Vollvertraglich garantierte europäische Datenresidenz ist bei Custom-Tarifen optional zubuchbar."
        : "Your data is stored at rest in the European Union — database (Neon, EU) and the AI engine (Botpress, EU), encrypted in transit and at rest. Application compute (Vercel) runs across EU and US regions depending on visitor location, with transfers to the US covered by Standard Contractual Clauses. Vexio AI Ltd is incorporated in British Columbia, Canada (covered by the EU adequacy decision for PIPEDA-subject organizations). Fully, contractually guaranteed EU data residency is available on Custom plans. Contact us for your data-sovereignty requirements."
    },
    {
      q: lang === "de" 
        ? "Wie funktioniert die Abrechnung für zusätzliche Unterhaltungen?" 
        : "How does billing work for additional conversations?",
      a: lang === "de"
        ? "Jeder Plan beinhaltet ein monatliches Gesprächskontingent. Darüber hinausgehende Gespräche werden zu einer transparenten Pauschale pro Gespräch abgerechnet (1,15 bis 1,30 USD pro Gespräch). Wir rechnen pro Gespräch ab – nicht pro 'Klärung' – für verlässliche Budgetplanungen, und wir weisen Ihre tatsächliche Lösungsrate durch einen geprüften KI-Richter nach. Sie behalten über Ihr Dashboard die volle Kontrolle und erhalten Warnungen vor Überschreitungen."
        : "Each plan includes a monthly conversation allowance. Beyond that, additional conversations are billed at a single flat per-conversation rate based on your plan (USD 1.15 to USD 1.30 per conversation). We bill per conversation — not per \"resolution\" — for predictable budgets, and we prove your real resolution rate with an audited AI judge (no provider should count silence as success). You have full visibility through your dashboard, and we alert you before any overage. No surprises on your invoice."
    },
    {
      q: lang === "de" 
        ? "Bin ich an einen langfristigen Vertrag gebunden?" 
        : "Am I locked into a long-term contract?",
      a: lang === "de"
        ? "Das hängt von Ihrem Abrechnungszyklus ab. Monatliche Pläne haben keine Bindung – Sie können jederzeit über Ihr Abrechnungsportal kündigen, und der Service läuft bis zum Ende des bezahlten Monats weiter. Jahrespläne werden für 12 Monate im Voraus bezahlt (wodurch die Einrichtungsgebühr entfällt); sie sind nicht erstattungsfähig, verlängern sich aber nach Ablauf nicht automatisch verpflichtend für weitere 12 Monate. Einrichtungsgebühren sind grundsätzlich nicht erstattungsfähig."
        : "It depends on your billing cycle. Monthly plans have no commitment — cancel anytime from your billing portal, and access continues to the end of the current month. Annual plans are prepaid for 12 months (which is how the setup fee is waived): they are non-refundable, but your service runs through the full term with no automatic re-lock beyond it. Setup fees are non-refundable in all cases."
    },
    {
      q: lang === "de" 
        ? "Benötigt mein Team technische Kenntnisse?" 
        : "Does my team need technical skills?",
      a: lang === "de"
        ? "Nein, überhaupt nicht. Vexio AI ist ein vollverwalteter Rundum-Sorglos-Service – wir übernehmen 100% der technischen Umsetzung. Sie erhalten ein einfaches Dashboard zur Überwachung der Interaktionen sowie ein persönliches Onboarding-Training, um vom ersten Tag an bestens vorbereitet zu sein."
        : "Not at all. Vexio AI is a fully managed service — we handle 100% of the technical side. Your team gets access to a simple dashboard to monitor conversations and performance, along with onboarding training to be self-sufficient from day one."
    }
  ];

  return (
    <section id="faq" className="w-full bg-white py-24 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/5 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            {lang === "de" ? "FAQ" : "FAQ"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-dark mt-4">
            {lang === "de" ? "Häufig gestellte Fragen" : "Frequently Asked Questions"}
          </h2>
          <p className="text-ink-secondary mt-4 text-base sm:text-lg">
            {lang === "de" 
              ? "Alles Wissenswerte über unseren vollverwalteten KI-Agenten-Komplettservice."
              : "Everything you need to know about our fully managed AI agent service."}
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqItems.map((item, idx) => {
            const isExpanded = activeIndex === idx;

            return (
              <div 
                key={idx}
                className="border border-gray-100 rounded-3xl bg-neutral-50/50 hover:bg-neutral-50 transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() => setActiveIndex(isExpanded ? null : idx)}
                  className="w-full flex items-center justify-between text-left p-6 sm:p-7.5 cursor-pointer focus:outline-none"
                  aria-expanded={isExpanded}
                >
                  <h3 className="font-display font-semibold text-base sm:text-lg text-ink-dark pr-4">
                    {item.q}
                  </h3>
                  <div className={`p-1 bg-white border border-gray-200/50 rounded-full transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>
                    <ChevronDown className="w-4 h-4 text-ink-secondary" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 sm:px-7.5 pb-7 sm:pb-8 border-t border-gray-100/50 pt-5 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
