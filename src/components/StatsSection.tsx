import React from "react";
import { motion } from "motion/react";
import { CheckCircle, BarChart3, Clock, Rocket } from "lucide-react";

interface StatsSectionProps {
  lang: "en" | "de";
}

export default function StatsSection({ lang }: StatsSectionProps) {
  const stats = [
    {
      value: "80%",
      label: lang === "de" ? "automatisierte Routinefragen" : "of routine queries automated",
      source: "McKinsey, 2024",
      icon: CheckCircle,
    },
    {
      value: "3x",
      label: lang === "de" ? "durchschnittlicher ROI für Kunden" : "average ROI for clients",
      source: "Gartner, 2024",
      icon: BarChart3,
    },
    {
      value: lang === "de" ? "<4 Wochen" : "<4 weeks",
      label: lang === "de" ? "mittlere Bereitstellungszeit" : "average deployment time",
      source: null,
      icon: Rocket,
    },
    {
      value: "24/7",
      label: lang === "de" ? "immer erreichbare Verfügbarkeit" : "always-on availability",
      source: null,
      icon: Clock,
    },
  ];

  return (
    <section id="stats" className="w-full bg-[#121212] py-16 text-white border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 dark-dot-grid pointer-events-none opacity-20" />
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#ff6200]/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="text-center md:text-left flex flex-col items-center md:items-start group"
              >
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl mb-4 text-[#ff6200] group-hover:bg-[#ff6200]/10 transition-colors duration-200">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display font-bold text-3xl sm:text-4.5xl tracking-tight text-white mb-1 leading-none">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-neutral-400 font-medium leading-relaxed">
                  {stat.label}
                </div>
                {stat.source && (
                  <span className="text-[10px] text-neutral-500 italic block mt-1.5 font-mono">
                    {stat.source}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
