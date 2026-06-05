import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Calendar, Shield, Cpu, Activity, Server, Layout, MessageSquare, Terminal } from "lucide-react";
import { translations } from "../translations";

interface HeroProps {
  lang: "en" | "de";
  onScrollToDemo: () => void;
}

export default function Hero({ lang, onScrollToDemo }: HeroProps) {
  const t = translations[lang];
  const [wordIndex, setWordIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"performance" | "distribution" | "code">("performance");

  const dynamicWords = lang === "en"
    ? ["your sales funnel.", "your customer desk.", "your business scaling.", "your lead capture."]
    : ["Ihre Verkäufe.", "Ihren Support.", "Ihr Firmen-Wachstum.", "Ihre Lead-Generierung."];

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % dynamicWords.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [dynamicWords.length]);

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-white pt-24 pb-28 border-b border-gray-100 hero-dot-grid">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
        {/* Soft background light projection matching brand color */}
        <div className="absolute top-10 left-10 w-[450px] h-[450px] bg-[#ff6200]/5 rounded-full blur-[110px]" />
        <div className="absolute top-40 right-10 w-[550px] h-[550px] bg-[#ff6200]/4 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Announcement Badge */}
        <div className="flex justify-center md:justify-start mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#ff6200]/5 border border-[#ff6200]/12 rounded-full shadow-3xs hover:bg-[#ff6200]/10 transition-all duration-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6200] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff6200]"></span>
            </span>
            <span className="text-[12px] font-medium text-[#ff6200] flex items-center gap-1">
              {lang === "de" ? "Maßgeschneiderte KI-Agenten, für Sie gebaut" : "Custom AI Agents, Built for You"}
            </span>
          </motion.div>
        </div>

        {/* Hero Copy Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-7.5xl font-bold tracking-tight text-ink-dark leading-[1.08]">
              {lang === "de" ? "Ihr KI-Partner." : "Your AI partner."}
              <br />
              <div className="relative inline-block text-[#ff6200] min-h-[1.25em] w-full sm:w-[500px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-0 top-0 w-full block text-[#ff6200]"
                  >
                    {dynamicWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </h1>

            <p className="mt-8 text-lg sm:text-xl text-ink-secondary leading-relaxed max-w-2xl">
              {lang === "de"
                ? "Wir entwerfen, implementieren und verwalten Ihre maßgeschneiderten KI-Agenten – für Kundendienst, Lead-Qualifikation und Prozessautomatisierung. Ein einziger Ansprechpartner, der sich um alles kümmert."
                : "We design, deploy, and manage your custom AI agents — customer support, lead qualification, and process automation. A single point of contact who takes care of everything."}
            </p>

            {/* Inbound CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 justify-center md:justify-start">
              <button
                onClick={onScrollToDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4.5 bg-ink-dark hover:bg-[#ff6200] text-white font-semibold rounded-full transition-all duration-300 shadow-md hover:shadow-[#ff6200]/25 cursor-pointer active:scale-98 text-[15px]"
              >
                {lang === "de" ? "Projekt starten" : "Start My Project"}
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
              
              <button
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4.5 bg-[#f4f4f5] hover:bg-neutral-200 text-ink-dark font-semibold rounded-full transition-all duration-300 cursor-pointer active:scale-98 text-[15px]"
              >
                <Calendar className="w-4.5 h-4.5 text-[#ff6200]" />
                {lang === "de" ? "Erstgespräch buchen" : "Book a Free Call"}
              </button>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono text-ink-secondary mt-5">
              <Shield className="w-4 h-4 text-[#ff6200]" />
              {lang === "de" ? "DSGVO-konform & in der EU gespeichert" : "GDPR compliant & stored at rest in the EU"}
            </div>
          </div>

          {/* Interactive Live Dashboard Mockup */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="w-full border border-gray-100 rounded-3xl bg-[#121212]/98 text-white shadow-2xl overflow-hidden font-sans"
            >
              
              {/* Dashboard Window Header */}
              <div className="bg-[#1c1c1c] border-b border-white/5 py-4.5 px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-neutral-400 pl-2.5 flex items-center gap-1.5 border-l border-white/10 ml-1">
                    <Terminal className="w-3.5 h-3.5 text-[#ff6200]" />
                    {lang === "de" ? "Vexio-systemsteuerung — v3.0" : "Vexio ai admin — active-dashboard.sh"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-neutral-400 font-medium uppercase tracking-wider">
                    {lang === "de" ? "MIG_EU_WEST (Live)" : "MIG_EU_WEST (Live)"}
                  </span>
                </div>
              </div>

              {/* Fast statistics grids */}
              <div className="grid grid-cols-4 gap-0.5 bg-white/5 border-b border-white/5">
                <div className="bg-[#121212] py-4.5 px-4 text-center">
                  <span className="text-[10px] font-mono font-medium opacity-50 uppercase block tracking-wider mb-1">UPTIME</span>
                  <span className="text-base sm:text-lg font-bold font-mono text-green-400">99.99%</span>
                </div>
                <div className="bg-[#121212] py-4.5 px-4 text-center border-l border-white/5">
                  <span className="text-[10px] font-mono font-medium opacity-50 uppercase block tracking-wider mb-1">LATENCY</span>
                  <span className="text-base sm:text-lg font-bold font-mono text-[#ff6200]">~45ms</span>
                </div>
                <div className="bg-[#121212] py-4.5 px-4 text-center border-l border-white/5">
                  <span className="text-[10px] font-mono font-medium opacity-50 uppercase block tracking-wider mb-1">CONVS/DAY</span>
                  <span className="text-base sm:text-lg font-bold font-mono">1,247</span>
                </div>
                <div className="bg-[#121212] py-4.5 px-4 text-center border-l border-white/5">
                  <span className="text-[10px] font-mono font-medium opacity-50 uppercase block tracking-wider mb-1">AGENTS</span>
                  <span className="text-base sm:text-lg font-bold font-mono text-purple-400">38 Live</span>
                </div>
              </div>

              {/* Central Dynamic Screen View */}
              <div className="p-6 h-[260px] overflow-y-auto">
                {activeTab === "performance" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-xs font-mono text-neutral-400 uppercase tracking-wide flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-[#ff6200]" />
                        {lang === "de" ? "Echtzeit-Performance-Metriken" : "Real-time deployment streams"}
                      </span>
                      <span className="text-[10px] font-mono text-[#ff6200]">27 messages/sec</span>
                    </div>

                    <div className="space-y-3 font-mono text-sm">
                      <div className="flex justify-between items-center text-xs bg-white/3 px-3 py-2 rounded-lg">
                        <span className="text-neutral-300">Active Handshakes (WebRTC + WhatsApp)</span>
                        <span className="font-bold text-white">436 connected</span>
                      </div>
                      <div className="flex justify-between items-center text-xs bg-white/3 px-3 py-2 rounded-lg">
                        <span className="text-neutral-300">Total API Transmissions</span>
                        <span className="font-bold text-neutral-300">12,481,213 packets</span>
                      </div>
                      <div className="flex justify-between items-center text-xs bg-white/3 px-3 py-2 rounded-lg">
                        <span className="text-neutral-300">Average NLP Resolution Confidence</span>
                        <span className="font-bold text-green-400">96.84% (Audited)</span>
                      </div>
                    </div>

                    {/* Simple live moving bars visualization */}
                    <div className="flex items-end justify-between h-14 pt-4 px-2">
                      {[40, 65, 35, 80, 55, 90, 45, 75, 60, 85, 50, 70, 45, 95, 35, 70].map((val, k) => (
                        <span 
                          key={k} 
                          className="w-1.5 rounded-t bg-[#ff6200]/80" 
                          style={{ 
                            height: `${val}%`,
                            animation: `voice-pulse ${1 + (k % 3) * 0.25}s infinite ease-in-out`,
                            animationDelay: `${k * 0.05}s`
                          }} 
                        />
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "distribution" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-xs font-mono text-neutral-400 uppercase tracking-wide flex items-center gap-1.5">
                        <Layout className="w-3.5 h-3.5 text-purple-400" />
                        {lang === "de" ? "Häufige Agenten-Typen" : "Agent Intent Distribution"}
                      </span>
                      <span className="text-[10px] font-mono text-purple-400">{lang === "de" ? "38 Agenten aktiv" : "38 active instances"}</span>
                    </div>

                    <div className="space-y-3.5 pt-2">
                      <div>
                        <div className="flex justify-between text-xs font-mono text-neutral-300 mb-1">
                          <span>Customer Service & Refund Management</span>
                          <span className="text-white">42%</span>
                        </div>
                        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#ff6200] h-full" style={{ width: "42%" }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-mono text-neutral-300 mb-1">
                          <span>Lead Qualifiers & Appointment Planners</span>
                          <span className="text-white">35%</span>
                        </div>
                        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                          <div className="bg-purple-500 h-full" style={{ width: "35%" }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-mono text-neutral-300 mb-1">
                          <span>Internal Knowledge Base RAG Agents</span>
                          <span className="text-white">23%</span>
                        </div>
                        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                          <div className="bg-cyan-400 h-full" style={{ width: "23%" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "code" && (
                  <div className="text-xs font-mono leading-relaxed text-emerald-400 select-all selection:bg-emerald-800 selection:text-white">
                    <p className="text-neutral-500">// {lang === "de" ? "Wissensdatenbank & RAG initialisieren" : "Initialize customizable corporate agent"}</p>
                    <p><span className="text-orange-400 font-semibold">const</span> agent = <span className="text-teal-300">createVexioAgent</span>(<span className="text-yellow-200">CLIENT_ID</span>, &#123;</p>
                    <p>&nbsp;&nbsp;knowledgeBase: &#123;</p>
                    <p>&nbsp;&nbsp;&nbsp;&nbsp;files: [<span className="text-yellow-200">&quot;finance_rules_v3.pdf&quot;</span>, <span className="text-yellow-200">&quot;inventory.csv&quot;</span>],</p>
                    <p>&nbsp;&nbsp;&nbsp;&nbsp;routingPolicy: <span className="text-yellow-200">&quot;strict_hallucination_guard&quot;</span></p>
                    <p>&nbsp;&nbsp;&#125;,</p>
                    <p>&nbsp;&nbsp;channels: [<span className="text-yellow-200">&quot;whatsapp&quot;</span>, <span className="text-yellow-200">&quot;web_widget&quot;</span>, <span className="text-yellow-200">&quot;slack&quot;</span>],</p>
                    <p>&nbsp;&nbsp;tools: [<span className="text-teal-300">execute_refund_payout</span>, <span className="text-teal-300">assign_hubspot_ticket</span>]</p>
                    <p>&#125;);</p>
                  </div>
                )}
              </div>

              {/* Administrative Subtabs Navigation */}
              <div className="flex bg-[#1c1c1c] border-t border-white/5 text-xs font-mono">
                <button
                  onClick={() => setActiveTab("performance")}
                  className={`flex-1 py-4 text-center cursor-pointer flex items-center justify-center gap-1.5 select-none ${activeTab === "performance" ? "bg-[#121212] font-semibold text-[#ff6200] border-t-2 border-[#ff6200]" : "text-neutral-400 hover:text-white"}`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  {lang === "de" ? "Live-Daten" : "Performance"}
                </button>
                <button
                  onClick={() => setActiveTab("distribution")}
                  className={`flex-1 py-4 text-center cursor-pointer flex items-center justify-center gap-1.5 border-l border-white/5 select-none ${activeTab === "distribution" ? "bg-[#121212] font-semibold text-purple-400 border-t-2 border-purple-400" : "text-neutral-400 hover:text-white"}`}
                >
                  <Layout className="w-3.5 h-3.5" />
                  {lang === "de" ? "Verteilung" : "Distribution"}
                </button>
                <button
                  onClick={() => setActiveTab("code")}
                  className={`flex-1 py-4 text-center cursor-pointer flex items-center justify-center gap-1.5 border-l border-white/5 select-none ${activeTab === "code" ? "bg-[#121212] font-semibold text-emerald-400 border-t-2 border-emerald-400" : "text-neutral-400 hover:text-white"}`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  {lang === "de" ? "SDK-Schnittstelle" : "SDK Config"}
                </button>
              </div>

            </motion.div>
          </div>

        </div>

        {/* Global Clients and Logos */}
        <div className="border-t border-gray-100 pt-12 mt-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <span className="text-xs font-bold text-ink-secondary font-mono tracking-widest uppercase md:text-left text-center block">
              {lang === "de" ? "WELTWEIT VON ENTWICKLERN UND UNTERNEHMEN GENUTZT" : "TRUSTED GLOBALLY BY GROWING AND MID-MARKET BRANDS"}
            </span>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center place-items-center opacity-65 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              <span className="text-[15px] font-bold tracking-widest text-[#121212] font-display">STRIPE</span>
              <span className="text-[15px] font-bold tracking-widest text-neutral-800 font-display">LINEAR</span>
              <span className="text-[15px] font-bold tracking-widest text-[#121212] font-display font-semibold">VERCEL</span>
              <span className="text-[14px] font-extrabold tracking-widest text-neutral-700 font-display text-xs">SUPABASE</span>
              <span className="text-[15px] font-bold tracking-widest text-[#121212] font-sans">RESEND</span>
              <span className="text-[14px] font-bold tracking-widest text-neutral-600 font-mono text-[13px]">PINECONE</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
