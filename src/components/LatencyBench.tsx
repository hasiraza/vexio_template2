import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ChevronRight, Play, Terminal, Cpu, Loader2, Sparkles } from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  titleDe: string;
  timeframe: string;
  timeframeDe: string;
  details: string;
  detailsDe: string;
  logs: string[];
}

export default function LatencyBench({ lang }: { lang: "en" | "de" }) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [logTrigger, setLogTrigger] = useState(0);
  const [logProgress, setLogProgress] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const steps: ProcessStep[] = [
    {
      number: "01",
      title: "Discovery & System Briefing",
      titleDe: "Anforderungsanalyse & Briefing",
      timeframe: "Week 1",
      timeframeDe: "Woche 1",
      details: "We host an in-depth workshop to map out your customer journey, locate knowledge sources, define backend API actions, and outline data integrations.",
      detailsDe: "Wir besprechen Ihre Kundenkanäle, lokalisieren Datenquellen, definieren Aktionen für Schnittstellen und konzipieren die Sicherheitsarchitektur.",
      logs: [
        "» Initializing requirement audit parameters...",
        "» Mapping business intents (80% routine automation targeted)",
        "» Scanning endpoints: HubSpot APIs, Google Calendar webhooks",
        "» GDPR / SOC-2 storage policy loaded: EU RESTRICTED DATA ONLY",
        "» Step 1 successfully specified and logged."
      ]
    },
    {
      number: "02",
      title: "RAG & Brain Architecture",
      titleDe: "Modell-Konzipierung & RAG",
      timeframe: "Week 2",
      timeframeDe: "Woche 2",
      details: "Our engineers import your documentation (PDFs, spreadsheets, Notion desks) into isolated vector database indices, creating a highly customized RAG system.",
      detailsDe: "Unsere Ingenieure binden Ihre Unterlagen (PDFs, Tabellen, Notizen) in eine isolierte Vektor-Datenbank ein. Wir sichern absolute Fakten-Präzision.",
      logs: [
        "» Creating isolated vector index: db_client_vault_v3",
        "» Chunking reference documents: compliance_v9.pdf (142 pages)",
        "» Building semantic embeddings matching brand voice...",
        "» Hallucination boundaries verified: strict_guard enabled",
        "» Core knowledge base fully trained."
      ]
    },
    {
      number: "03",
      title: "Development & Iterative Testing",
      titleDe: "Entwicklung & Iterationstests",
      timeframe: "Week 3",
      timeframeDe: "Woche 3",
      details: "We build your chatbot widgets, WhatsApp flows, and CRM webhook pipelines, running hundreds of simulated agent conversations to calibrate resolution confidence.",
      detailsDe: "Wir programmieren Ihre Widgets, WhatsApp-Schnittstellen und API-Trigger. Hunderte simulierte Chats optimieren die Treffsicherheit.",
      logs: [
        "» Compiling custom conversational workflows...",
        "» Simulating 1,000 conversational test loops...",
        "» Calibrating sentiment thresholds and tone settings",
        "» API webhook tests authorized: status 200 (Stripe & Salesforce)",
        "» Target resolution confidence reached: 96.84%"
      ]
    },
    {
      number: "04",
      title: "Production Deployment & Support",
      titleDe: "Go-Live & Kontinuierliche Wartung",
      timeframe: "Week 4",
      timeframeDe: "Woche 4",
      details: "Go-live on your web widget and communication channels. We provide ongoing conversational optimization, fine-tuning, and a dedicated point of contact.",
      detailsDe: "Ihr Agent geht per Widget und Messenger live. Wir überwachen die Anfragen, kalibrieren Intents nach und stehen Ihnen dediziert zur Seite.",
      logs: [
        "» Syncing live production nodes... 100% active",
        "» Web Widget injected safely via secure script",
        "» WhatsApp Business API status: connected",
        "» Initializing main dashboard telemetry and audit logger",
        "» AGENT DEPLOYED SUCCESSFUL. Standing by for queries..."
      ]
    }
  ];

  // Run terminal sequence whenever active step changes
  useEffect(() => {
    setRunning(true);
    setLogProgress([]);
    const activeLogs = steps[activeStepIdx].logs;
    let curr = 0;

    const timer = setInterval(() => {
      if (curr < activeLogs.length) {
        setLogProgress((prev) => [...prev, activeLogs[curr]]);
        curr++;
      } else {
        setRunning(false);
        clearInterval(timer);
      }
    }, 450);

    return () => clearInterval(timer);
  }, [activeStepIdx, logTrigger]);

  return (
    <section id="developer-experience" className="w-full bg-slate-50 py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/5 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            {lang === "de" ? "Unser Prozess" : "Our Process"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-dark mt-4">
            {lang === "de" ? "In 4 Schritten schlüsselfertig im Einsatz" : "From brief to deployment in four steps"}
          </h2>
          <p className="text-ink-secondary mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === "de"
              ? "Ein bewährter Prozess für höchste Datensparsamkeit, Faktenpräzision und Speed. Keine Standard-Templates, kein Risiko."
              : "A proven, engineering-led process designed for speed and safety. No generic templates, no guesswork — just dedicated results."}
          </p>
        </div>

        {/* Timeline List and Interactive Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive Timeline Selectable Blocks */}
          <div className="lg:col-span-6 space-y-4">
            {steps.map((st, idx) => {
              const isActive = activeStepIdx === idx;
              const stepTitle = lang === "de" ? st.titleDe : st.title;
              const stepTimeframe = lang === "de" ? st.timeframeDe : st.timeframe;
              const stepDetails = lang === "de" ? st.detailsDe : st.details;

              return (
                <button
                  key={st.number}
                  onClick={() => {
                    if (!running) {
                      setActiveStepIdx(idx);
                    }
                  }}
                  className={`w-full text-left p-6 sm:p-7 rounded-3xl border transition-all duration-300 relative flex gap-5 cursor-pointer select-none group focus:outline-none ${isActive ? "bg-white border-[#ff6200] shadow-md scale-102" : "bg-neutral-50/50 hover:bg-neutral-50 border-gray-100"}`}
                >
                  <div className="flex flex-col items-center">
                    <span className={`text-xs font-bold font-mono px-2 py-1 rounded-md text-center mt-1 block ${isActive ? "bg-[#ff6200] text-white" : "bg-neutral-100 text-ink-secondary"}`}>
                      {st.number}
                    </span>
                    <div className="w-0.5 grow bg-neutral-200 mt-3 hidden sm:block opacity-60" />
                  </div>

                  <div className="space-y-1.5 flex-1 pr-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-base sm:text-lg text-ink-dark group-hover:text-[#ff6200] transition-colors duration-200 font-display">
                        {stepTitle}
                      </h3>
                      <span className={`text-[11px] font-semibold uppercase tracking-wider font-mono px-2.5 py-1 rounded-full ${isActive ? "bg-orange-100/60 text-[#ff6200]" : "bg-neutral-100 text-ink-secondary"}`}>
                        {stepTimeframe}
                      </span>
                    </div>
                    
                    <p className={`text-xs sm:text-[13.5px] leading-relaxed transition-all duration-200 ${isActive ? "text-ink-secondary" : "text-neutral-400 line-clamp-1"}`}>
                      {stepDetails}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Live Sandbox Debugger Terminal */}
          <div className="lg:col-span-6">
            <div className="border border-gray-100 rounded-3.5xl bg-[#121212] text-[#eeffff] shadow-xl overflow-hidden font-mono text-[13px] relative">
              
              {/* Terminal Title Bar */}
              <div className="bg-[#1c1c1c] border-b border-white/5 py-4 px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block" />
                  </div>
                  <span className="text-xs text-neutral-400 ml-4 border-l border-white/10 pl-4 font-mono">
                    orizn-compiler --deploy --step={steps[activeStepIdx].number}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLogTrigger((prev) => prev + 1)}
                  disabled={running}
                  className="p-1 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] text-orange-400 uppercase font-semibold tracking-wider transition-colors cursor-pointer flex items-center gap-1"
                >
                  {running ? <Loader2 className="w-3 h-3 animate-spin text-orange-400" /> : <Play className="w-3 h-3 text-orange-400" />}
                  {lang === "de" ? "Wiederholen" : "Rerun"}
                </button>
              </div>

              {/* Terminal Output logs console box */}
              <div className="p-6 h-[270px] flex flex-col justify-between bg-[#121212]">
                <div className="space-y-3">
                  <AnimatePresence>
                    {logProgress.map((log, lidx) => (
                      <motion.div
                        key={lidx}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.15 }}
                        className={`font-mono text-[12.5px] leading-relaxed ${log.includes("DEPLOYED") || log.includes("trained") || log.includes("reached") ? "text-green-400 font-semibold" : log.includes("ENDPOINT") || log.includes("bound") ? "text-teal-400" : "text-neutral-300"}`}
                      >
                        {log}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {running && (
                    <div className="flex items-center gap-2 text-neutral-500 pt-1">
                      <span className="w-1.5 h-4 bg-orange-400 animate-pulse inline-block" />
                      <span className="text-xs italic text-neutral-400">{lang === "de" ? "Inferenz-Modul arbeitet..." : "Writing environment variables..."}</span>
                    </div>
                  )}
                </div>

                {/* Log progress metadata checkmark status */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                  <span>Compilation: {running ? "running" : "success"}</span>
                  <span className="flex items-center gap-1.5 bg-green-950/20 text-green-400 px-2 py-0.5 rounded-md border border-green-800/10 font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-3 h-3 text-green-400" />
                    Verified (SOC-2)
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
