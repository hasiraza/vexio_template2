import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, Cpu, BookOpen, Layers, Sparkles, LogIn, Globe } from "lucide-react";
import { translations } from "../translations";

interface HeaderProps {
  lang: "en" | "de";
  setLang: (lang: "en" | "de") => void;
  onScrollToDemo: () => void;
  onScrollToFeatures: () => void;
  onScrollToDevelopers: () => void;
  onScrollToPricing: () => void;
}

export default function Header({
  lang,
  setLang,
  onScrollToDemo,
  onScrollToFeatures,
  onScrollToDevelopers,
  onScrollToPricing,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[lang];

  return (
    <header id="main-header" className="sticky top-0 z-50 w-full bg-white/75 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        {/* Brand Logo matching Orizn */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 60 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white">
              <path
                d="M 12.662 20.927 L 11.312 16.345 L 4.423 16.345 L 3.073 20.927 L 0 20.927 L 6.305 0 L 9.405 0 L 15.735 20.927 Z M 17.28 20.927 L 17.28 6.624 L 27.61 6.624 L 27.61 20.928 L 24.696 20.928 L 24.696 9.272 L 20.193 9.272 L 20.193 20.927 L 17.279 20.927 Z M 29.927 6.623 L 40.257 6.623 L 40.257 20.927 L 37.344 20.927 L 37.344 20.186 C 36.602 20.821 35.596 21.192 34.43 21.192 C 31.675 21.192 29.927 19.206 29.927 16.08 C 29.927 13.007 31.675 11.073 34.43 11.073 C 35.596 11.073 36.602 11.418 37.344 12.053 L 37.344 9.139 L 29.927 9.139 Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-ink-dark flex items-center gap-1">
            orizn<span className="text-brand font-light">.ai</span>
          </span>
        </a>

        {/* Desktop Menu items */}
        <nav className="hidden md:flex items-center gap-7">
          <button
            onClick={onScrollToDemo}
            className="text-[14px] font-medium text-ink-secondary hover:text-ink-dark transition-colors duration-200 cursor-pointer"
          >
            {t.navDemo}
          </button>
          <button
            onClick={onScrollToFeatures}
            className="text-[14px] font-medium text-ink-secondary hover:text-ink-dark transition-colors duration-200 cursor-pointer"
          >
            {t.navFeatures}
          </button>
          <button
            onClick={onScrollToDevelopers}
            className="text-[14px] font-medium text-ink-secondary hover:text-ink-dark transition-colors duration-200 cursor-pointer"
          >
            {t.navDevelopers}
          </button>
          <button
            onClick={onScrollToPricing}
            className="text-[14px] font-medium text-ink-secondary hover:text-ink-dark transition-colors duration-200 cursor-pointer"
          >
            {t.navPricing} <span className="text-[10px] text-brand ml-1 font-mono uppercase">Orizn-3</span>
          </button>
          <button
            onClick={() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })}
            className="text-[14px] font-medium text-ink-secondary hover:text-ink-dark transition-colors duration-200 cursor-pointer"
          >
            FAQ
          </button>
          <button
            onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
            className="text-[14px] font-medium text-ink-secondary hover:text-ink-dark transition-colors duration-200 cursor-pointer"
          >
            {lang === "de" ? "Erstgespräch" : "Discovery Call"}
          </button>
        </nav>

        {/* Header Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* Custom Language Switcher */}
          <div className="flex items-center bg-gray-100 rounded-full p-0.5 border border-gray-200/50 shadow-3xs hover:bg-gray-200/50 transition-all">
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${lang === "en" ? "bg-white text-[#ff6200] shadow-3xs" : "text-gray-500 hover:text-gray-800"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("de")}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${lang === "de" ? "bg-white text-[#ff6200] shadow-3xs" : "text-gray-500 hover:text-gray-800"}`}
            >
              DE
            </button>
          </div>

          <a
            href="https://orizn.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-dark hover:text-[#ff6200] transition-colors duration-200"
          >
            <LogIn className="w-4 h-4" />
            {t.navSignIn}
          </a>
          <button
            onClick={onScrollToDemo}
            className="inline-flex items-center gap-1 px-4 py-2 bg-ink-dark hover:bg-brand text-white text-[14px] font-medium rounded-full transition-all duration-200 shadow-sm cursor-pointer"
          >
            {t.navStartBuilding}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger menu */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobile Language selector pill */}
          <button
            onClick={() => setLang(lang === "en" ? "de" : "en")}
            className="flex items-center gap-1 px-2.5 py-1 bg-gray-100 border border-gray-200 hover:bg-gray-200/70 text-ink-dark text-xs font-bold rounded-full transition-all cursor-pointer"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-brand" />
            <span className="uppercase">{lang}</span>
          </button>

          <button
            onClick={onScrollToDemo}
            className="px-3 py-1.5 bg-brand text-white text-xs font-medium rounded-full transition-all duration-200 cursor-pointer"
          >
            {t.navLiveDemo}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-ink-dark hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden w-full bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onScrollToDemo();
                }}
                className="flex items-center gap-2.5 py-2 text-[15px] font-medium text-ink-secondary hover:text-ink-dark text-left w-full cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-brand" />
                {t.navDemo}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onScrollToFeatures();
                }}
                className="flex items-center gap-2.5 py-2 text-[15px] font-medium text-ink-secondary hover:text-ink-dark text-left w-full cursor-pointer"
              >
                <Layers className="w-4 h-4 text-brand" />
                {t.navFeatures}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onScrollToDevelopers();
                }}
                className="flex items-center gap-2.5 py-2 text-[15px] font-medium text-ink-secondary hover:text-ink-dark text-left w-full cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-brand" />
                {t.navDevelopers}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onScrollToPricing();
                }}
                className="flex items-center gap-2.5 py-2 text-[15px] font-medium text-ink-secondary hover:text-ink-dark text-left w-full cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-brand" />
                {t.navPricing}
              </button>

              <div className="h-px bg-gray-100 my-1" />

              <div className="flex items-center justify-between gap-4 pt-2">
                <a
                  href="https://orizn.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2.5 border border-gray-200 hover:bg-gray-50 rounded-full font-medium text-ink-dark transition-colors duration-200"
                >
                  {t.navSignIn}
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onScrollToDemo();
                  }}
                  className="flex-1 text-center py-2.5 bg-brand hover:bg-brand/90 text-white rounded-full font-medium transition-colors cursor-pointer"
                >
                  {t.navStartBuilding}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
