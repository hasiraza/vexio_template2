import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import SophieLive from "./components/SophieLive";
import AvatarShowcase from "./components/AvatarShowcase";
import LatencyBench from "./components/LatencyBench";
import AgenticDemo from "./components/AgenticDemo";
import Pricing from "./components/Pricing";
import FAQSection from "./components/FAQSection";
import BookingSection from "./components/BookingSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState<"en" | "de">("en");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-white select-none antialiased">
      {/* Header Navigation Bar */}
      <Header
        lang={lang}
        setLang={setLang}
        onScrollToDemo={() => scrollToSection("showcase")}
        onScrollToFeatures={() => scrollToSection("showcase")}
        onScrollToDevelopers={() => scrollToSection("developer-experience")}
        onScrollToPricing={() => scrollToSection("pricing")}
      />

      <main className="w-full">
        {/* Hero Section */}
        <Hero
          lang={lang}
          onScrollToDemo={() => scrollToSection("showcase")}
        />

        {/* Key business statistics */}
        <StatsSection lang={lang} />

        {/* Dynamic Channel & Database Showcase (What We Build) */}
        <AvatarShowcase lang={lang} />

        {/* Accuracy and Latency Benchmarks (Our Process Timeline) */}
        <LatencyBench lang={lang} />

        {/* System Integrations (CRM & Channels) */}
        <AgenticDemo lang={lang} />

        {/* Corporate Enterprise Security Guidelines */}
        <SophieLive lang={lang} />

        {/* Orizn AI SLA Pricing Tariff Grid */}
        <Pricing lang={lang} onScrollToDemo={() => scrollToSection("booking")} />

        {/* Frequently Asked Questions */}
        <FAQSection lang={lang} />

        {/* Booking Calendar Slot Scheduler */}
        <BookingSection lang={lang} />

        {/* Direct Inbound Messaging & GDPR Assessment */}
        <ContactSection lang={lang} />
      </main>

      {/* Structured Dark Sitemap Brand Footer */}
      <Footer lang={lang} onScrollToDemo={() => scrollToSection("booking")} />
    </div>
  );
}
