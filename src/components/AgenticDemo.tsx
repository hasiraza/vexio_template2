import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cable, ChevronRight, Cpu, Database, Send, Server, Sparkles, Terminal } from "lucide-react";

interface IntegrationItem {
  name: string;
  logo: string;
  type: string;
  desc: string;
}

interface IntegrationTab {
  id: string;
  name: string;
  nameDe: string;
  title: string;
  titleDe: string;
  desc: string;
  descDe: string;
  items: IntegrationItem[];
  codeTemplate: string;
}

export default function AgenticDemo({ lang }: { lang: "en" | "de" }) {
  const [activeTab, setActiveTab] = useState("crm");

  const tabs: IntegrationTab[] = [
    {
      id: "crm",
      name: "CRM & Helpdesk",
      nameDe: "CRM & Kundensupport",
      title: "Sync custom ticket structures and lead parameters",
      titleDe: "Automatische Ticket-Zuweisung & CRM-Aktualisierungen",
      desc: "Connect your helpdesks directly. Our AI qualification structures parse and record caller profiles as structured parameters automatically.",
      descDe: "Verknüpfen Sie Chat-Ergebnisse direkt mit Ihrem Support-Desk. Neue Kundenabsichten werden ohne Datenverlust als Felder gespeichert.",
      codeTemplate: `// Injecting HubSpot lead parameter pipeline
agent.bindCRM("hubspot", {
  autoAssignOwner: "sales_inbound_tier_1",
  syncConversationLogs: true,
  requiredFields: ["company", "email", "budget_estimate"]
});`,
      items: [
        { name: "HubSpot", logo: "🧡", type: "CRM System", desc: "Update sales pipelines and lead stages instantly." },
        { name: "Zendesk", logo: "🟢", type: "Helpdesk Protocol", desc: "Open, escalate, and resolve customer support tickets." },
        { name: "Salesforce", logo: "☁️", type: "Enterprise CRM", desc: "File accounts, capture records, and track conversions." },
        { name: "Intercom", logo: "🔵", type: "Customer Messaging", desc: "Seamless human escalation handovers." }
      ]
    },
    {
      id: "channels",
      name: "Communication Channels",
      nameDe: "Messenger & Kanäle",
      title: "One unified core agent running on all platforms",
      titleDe: "Ein gemeinsamer KI-Verstand auf all Ihren Kanälen",
      desc: "Our API gateway synchronizes state and context variables across all user communication touchpoints with full, reliable persistence.",
      descDe: "Unser API-Gateway synchronisiert Unterhaltungen und Zustände über WhatsApp, Slack, Web-Widgets und E-Mail hinweg.",
      codeTemplate: `// Syncing omni-channel message routers
agent.deployChannels({
  whatsapp: { enabled: true, approvedTemplateId: "orizn_leads" },
  slack: { channelEscalation: "support-critical-alarms" },
  teams: { enabled: true, tenantAuth: "eu_cluster_891" }
});`,
      items: [
        { name: "WhatsApp Business", logo: "💬", type: "Messenger Channel", desc: "Direct client touchpoints with official API templates." },
        { name: "Slack", logo: "🟪", type: "Internal Workspace", desc: "Dispatch real-world alerts and team logs." },
        { name: "Microsoft Teams", logo: "👥", type: "Enterprise Messaging", desc: "Enable collaborative internal assistants." },
        { name: "E-Mail Core Gateway", logo: "✉️", type: "Mail Protocols", desc: "Automate inbound email support ticket clearing." }
      ]
    },
    {
      id: "scheduling",
      name: "Calendar & Booking",
      nameDe: "Kalender & Buchungen",
      title: "Autonomously book meetings and resolve scheduling delays",
      titleDe: "Autonome Terminvereinbarung ohne Kalenderchaos",
      desc: "Your agents handle the friction of scheduling, checks absolute availability matching your calendar, books slots, and issues alerts.",
      descDe: "Die KI gleicht freie Zeiten in Ihrem Kalender ab, blockiert freie Slots, trägt Termine ein und versendet Einladungsmails.",
      codeTemplate: `// Synchronize executive calendars and active Webhook triggers
agent.bindScheduler("google_calendar", {
  ownerEmail: "architect@orizn.ai",
  meetingDurationMinutes: 30,
  exclusionHours: ["12:00-13:00"]
});`,
      items: [
        { name: "Google Calendar", logo: "📅", type: "Cloud Calendering", desc: "Real-time read/write for seamless scheduling." },
        { name: "Outlook Office 365", logo: "📧", type: "Enterprise Calendar", desc: "Fully compliant workplace meeting sync." },
        { name: "Cal.com", logo: "🔗", type: "Open Scheduling", desc: "White-label responsive booking integration." },
        { name: "Loom Webhooks", logo: "🎥", type: "Video Callback", desc: "Attach link parameters inside invitations." }
      ]
    }
  ];

  const activeTabData = tabs.find((t) => t.id === activeTab) || tabs[0];
  const translatedTitle = lang === "de" ? activeTabData.titleDe : activeTabData.title;
  const translatedDesc = lang === "de" ? activeTabData.descDe : activeTabData.desc;

  return (
    <section id="developers" className="w-full bg-white py-24 border-t border-gray-100 relatve overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center md:text-left">
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/5 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Cable className="w-3.5 h-3.5" />
            {lang === "de" ? "Nahtlose Schnittstellen" : "System Integrations"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-dark mt-4">
            {lang === "de" ? "Anbindung an Ihre Systeme" : "Connects to your existing tools and channels"}
          </h2>
          <p className="text-ink-secondary mt-4 text-base sm:text-lg">
            {lang === "de"
              ? "Unsere Schnittstellen verbinden Ihre KI-Agenten zuverlässig mit Datenbanken, CRM-Systemen und Kommunikationskanälen."
              : "Every agent we build integrates seamlessly with your CRM, helpdesk, calendar, and communication platforms."}
          </p>
        </div>

        {/* Categories Tab Selector and Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-4 space-y-3">
            {tabs.map((tb) => {
              const nameText = lang === "de" ? tb.nameDe : tb.name;
              return (
                <button
                  key={tb.id}
                  onClick={() => setActiveTab(tb.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between select-none ${activeTab === tb.id ? "bg-ink-dark text-white border-ink-dark font-semibold shadow-sm scale-102" : "bg-neutral-50 hover:bg-neutral-100 text-ink-dark border-gray-100 font-medium"}`}
                >
                  <span className="text-sm font-semibold">{nameText}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${activeTab === tb.id ? "translate-x-1" : ""}`} />
                </button>
              );
            })}
          </div>

          {/* Core Content details Panel with custom logs */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-neutral-50 border border-gray-100 rounded-3.5xl p-6 sm:p-9 shadow-2xs">
              
              <div className="space-y-4 mb-8">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink-dark">
                  {translatedTitle}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                  {translatedDesc}
                </p>
              </div>

              {/* Grid representation of integrations items within active subtab */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-8 border-b border-gray-200/50">
                {activeTabData.items.map((item, key) => (
                  <div key={key} className="bg-white border border-gray-100 p-4 rounded-2xl flex gap-3.5 items-start">
                    <span className="text-2xl bg-neutral-50 p-2 border border-gray-100 rounded-xl block font-sans">{item.logo}</span>
                    <div>
                      <h4 className="font-bold text-sm text-ink-dark font-sans">{item.name}</h4>
                      <p className="text-[10px] font-mono text-[#ff6200] font-semibold tracking-wider mt-0.5">{item.type}</p>
                      <p className="text-xs text-ink-secondary leading-normal mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Code Integration display block */}
              <div className="pt-6">
                <span className="text-xs font-mono font-medium opacity-50 block uppercase mb-3.5 tracking-wider">{lang === "de" ? "Auszug aus der Konfigurationsdatei" : "API Handshake Syntax"}</span>
                <div className="bg-[#121212] overflow-x-auto text-emerald-400 font-mono text-xs rounded-2xl p-4.5 border border-white/5 shadow-inner">
                  <pre className="whitespace-pre">{activeTabData.codeTemplate}</pre>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
