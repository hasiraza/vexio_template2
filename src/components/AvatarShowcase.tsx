import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageSquare, ShieldAlert, UserCheck, CalendarDays, Share2, Workflow, Database, BarChart3, ArrowRight } from "lucide-react";

interface AgentSolution {
  id: string;
  name: string;
  nameDe: string;
  description: string;
  descriptionDe: string;
  benefit: string;
  benefitDe: string;
  icon: any;
  color: string;
}

interface AvatarShowcaseProps {
  lang: "en" | "de";
}

const SOLUTIONS: AgentSolution[] = [
  {
    id: "chatbots",
    name: "Custom AI Chatbots",
    nameDe: "Kundenspezifische KI-Chatbots",
    description: "Intelligent conversational agents trained on your specialized knowledge base, handling customer inquiries accurately around the clock.",
    descriptionDe: "Intelligente, auf Ihre Wissensdatenbank trainierte Chatbots, die kundenbezogene Vorgänge rund um die Uhr fehlerfrei klären.",
    benefit: "Reduces basic inquiries, answer instantly, matches conversational tone of your brand.",
    benefitDe: "Beantwortet Routine-Fragen in Millisekunden exakt im Tone-of-Voice lhrer Marke.",
    icon: MessageSquare,
    color: "text-orange-500 bg-orange-500/5 border-orange-500/12"
  },
  {
    id: "service",
    name: "Customer Service Agents",
    nameDe: "Kundenservice-Agenten",
    description: "Resolve up to 80% of incoming support tickets automatically, seamlessly escalating complex query tickets to human agents only when strictly necessary.",
    descriptionDe: "Lösen Sie bis zu 80% lhrer eingehenden Support-Tickets vollautomatisch. Schafft intelligente Eskalationsübergaben an Ihr Team.",
    benefit: "Syncs directly with Zendesk, HubSpot, and Salesforce, maintaining SLAs.",
    benefitDe: "Direkte Synchronisation mit Zendesk, HubSpot und Salesforce zur Einhaltung lhrer SLAs.",
    icon: ShieldAlert,
    color: "text-[#ff6200] bg-[#ff6200]/5 border-[#ff6200]/12"
  },
  {
    id: "leads",
    name: "Lead Capture & Qualification",
    nameDe: "Lead-Erfassung & Qualifizierung",
    description: "Engage visitor traffic in real-time. Ask dynamic interest qualification questions, capture structured contact profiles, and route hot prospects.",
    descriptionDe: "Erfassen Sie Besucher-Interesse in Echtzeit. Qualifizieren Sie Leads durch smarte Dialoge und leiten Sie heiße Leads an den Vertrieb weiter.",
    benefit: "Increases lead-to-opportunity rates by up to 44% with immediate chats.",
    benefitDe: "Steigert lhre Inbound-Konversionsrate um bis zu 44% durch sofortige Interaktion.",
    icon: UserCheck,
    color: "text-emerald-500 bg-emerald-500/5 border-emerald-500/12"
  },
  {
    id: "booking",
    name: "Appointment Scheduling",
    nameDe: "Terminvereinbarung",
    description: "Our AI handles the entire back-and-forth of scheduling, checks availability in real-time, books slots, syncs calendar invites, and triggers alerts.",
    descriptionDe: "Die KI übernimmt die gesamte Terminabstimmung, prüft freie Termine in Echtzeit, bucht Slots und versendet Einladungen.",
    benefit: "Connects securely with Google Calendar, Outlook, and scheduling webhooks.",
    benefitDe: "Direkte Anbindung an Google Kalender, Outlook und Buchungs-Webhooks.",
    icon: CalendarDays,
    color: "text-blue-500 bg-blue-500/5 border-blue-500/12"
  },
  {
    id: "channels",
    name: "Multi-Channel Deployment",
    nameDe: "Multi-Kanal-Bereitstellung",
    description: "Deploy one unified semantic core brain onto web widgets, WhatsApp Business, Slack, Microsoft Teams, SMS, or corporate email setups.",
    descriptionDe: "Integrieren Sie einen gemeinsamen KI-Kern gleichzeitig auf lhrer Webseite, in WhatsApp, Slack, Teams, SMS und E-Mail.",
    benefit: "Omnipresent support matches clients exactly where they prefer to talk.",
    benefitDe: "Nahtlose Omnischnittstelle zur bestmöglichen Erreichbarkeit für lhre Kunden.",
    icon: Share2,
    color: "text-purple-500 bg-purple-500/5 border-purple-500/12"
  },
  {
    id: "workflows",
    name: "Custom AI Workflows",
    nameDe: "Automatisierte KI-Workflows",
    description: "Execute actions instead of just answering. Trigger refunds, update customer databases, generate invoices, or file support escalations automatically.",
    descriptionDe: "Aktionen ausführen statt nur Fragen beantworten. Stoßen Sie Rückerstattungen, Datenbank-Updates oder Ticket-Einträge autonom an.",
    benefit: "Links conversational intents directly to external business APIs.",
    benefitDe: "Verbindet Kundenabsichten per Schnittstelle mit lhren internen Systemen.",
    icon: Workflow,
    color: "text-cyan-500 bg-cyan-500/5 border-cyan-500/12"
  },
  {
    id: "rag",
    name: "Knowledge Base Integration",
    nameDe: "Smarte Wissensdatenbank",
    description: "Consolidate PDFs, internal wikis, spreadsheets, Notion desks, or Google docs securely into isolated RAG embeddings that never leak.",
    descriptionDe: "Sichern Sie PDFs, FAQs, Richtlinien und Notizen in einer isolierten Vektordatenbank, die keine privaten Daten nach außen teilt.",
    benefit: "Zero AI hallucinations due to rigid verifier routing safeguards.",
    benefitDe: "Vollkommen verlässliche Antworten durch strenge Inhalts-Verifizierungen.",
    icon: Database,
    color: "text-indigo-500 bg-indigo-500/5 border-indigo-500/12"
  },
  {
    id: "analytics",
    name: "Analytics & ROI Reporting",
    nameDe: "Analysen & Erfolgs-Dashboards",
    description: "Gain 100% visibility over top automated topics, precise resolution performance, lead quality conversions, and overall customer satisfaction.",
    descriptionDe: "Erhalten Sie lückenlose Einblicke in automatisierte Themenbereiche, Lösungsraten, Lead-Qualität und die Kundenzufriedenheit.",
    benefit: "Proves return on investments transparently with audit logs.",
    benefitDe: "Weist den Wert der Automatisierung durch detaillierte Berichte auditierbar nach.",
    icon: BarChart3,
    color: "text-pink-500 bg-pink-500/5 border-pink-500/12"
  }
];

export default function AvatarShowcase({ lang }: AvatarShowcaseProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="showcase" className="w-full bg-white py-24 relative border-t border-gray-100">
      <div className="absolute inset-0 hero-dot-grid pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center md:text-left">
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/5 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {lang === "de" ? "Das bieten unsere Agenten" : "What We Build"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-dark mt-4">
            {lang === "de" ? "Auf Ihr Unternehmen zugeschnittene KI-Agenten" : "AI agents tailored to your business needs"}
          </h2>
          <p className="text-ink-secondary mt-4 text-base sm:text-lg">
            {lang === "de"
              ? "Jeder Agent wird schlüsselfertig von unseren Experten entwickelt, auf lhre Daten trainiert und passgenau in lhre Systeme integriert."
              : "Every agent is custom-designed by our engineers, trained strictly on your documentation, and deployed across your communications."}
          </p>
        </div>

        {/* 2-Column Pitch Text Panel (Copy-pasted from original) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 pb-10 border-b border-gray-100">
          <div className="lg:col-span-8">
            <p className="text-base sm:text-[17px] text-ink-secondary leading-relaxed">
              {lang === "de" ? (
                <>
                  Orizn AI entwickelt maßgeschneiderte Kognitive Workflows: <strong className="text-ink-dark">Chatbots, Kundendienst-Agenten, Lead-Erfassungs-Systeme, Reservierungs-Assistenten und Workflow-Automatisierungen</strong>. Jeder Agent wird individuell für Sie konzipiert, mit Ihren PDFs oder CRMs trainiert und in unter 4 Wochen einsatzbereit bereitgestellt – vollkommen schlüsselfertig und wartungsfrei für Ihr Team.
                </>
              ) : (
                <>
                  Orizn AI designs six types of custom AI-powered assistants: <strong className="text-ink-dark">chatbots, customer service agents, lead capture bots, appointment scheduling, multi-channel deployment, and workflow automation</strong>. Every solution is built-to-order, trained on client data, and deployed in under 4 weeks across web, WhatsApp, Slack, Teams, SMS, and email.
                </>
              )}
            </p>
          </div>
          <div className="lg:col-span-4 flex items-center lg:justify-end">
            <button
              onClick={() => {
                const target = document.getElementById("booking");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center gap-2 group text-[#ff6200] font-semibold text-sm hover:text-[#e05600] cursor-pointer transition-colors"
            >
              {lang === "de" ? "Sprechen Sie mit einem Experten" : "Speak with an implementation expert"}
              <ArrowRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* solutions Grid matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOLUTIONS.map((sol) => {
            const IconComponent = sol.icon;
            const isHovered = hoveredId === sol.id;

            return (
              <motion.div
                key={sol.id}
                onMouseEnter={() => setHoveredId(sol.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ y: -5 }}
                className={`border border-gray-100/90 rounded-3.5xl p-6 relative overflow-hidden transition-all duration-300 bg-white shadow-2xs ${isHovered ? "border-[#ff6200] shadow-md" : ""}`}
              >
                {/* Sol icon with custom backplate */}
                <div className={`p-3.5 rounded-2.5xl border w-fit mb-5 ${sol.color}`}>
                  <IconComponent className="w-5.5 h-5.5" />
                </div>

                <h3 className="font-semibold text-lg sm:text-xl text-ink-dark mb-2 font-display">
                  {lang === "de" ? sol.nameDe : sol.name}
                </h3>

                <p className="text-sm text-ink-secondary leading-relaxed mb-6 font-normal">
                  {lang === "de" ? sol.descriptionDe : sol.description}
                </p>

                {/* highlight value badge */}
                <div className="pt-4 border-t border-gray-100/60 mt-auto">
                  <span className="text-[11px] font-mono uppercase font-semibold text-ink-secondary tracking-wide flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6200] inline-block" />
                    {lang === "de" ? sol.benefitDe : sol.benefit}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
