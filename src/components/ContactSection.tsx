import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Send, CheckCircle, Shield, User, Building, MessageSquare } from "lucide-react";

interface ContactSectionProps {
  lang: "en" | "de";
}

export default function ContactSection({ lang }: ContactSectionProps) {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "", consent: false });
  const [isSent, setIsSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message || !formData.consent) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setIsSent(true);
    }, 1200);
  };

  return (
    <section id="contact" className="w-full bg-white py-24 border-t border-gray-100 relatve overflow-hidden">
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden pointer-events-none">
        {/* Wireframe grids at bottom */}
        <div className="opacity-[0.12] h-[50%] w-[160%] origin-bottom bg-[size:4rem_4rem]" style={{
          backgroundImage: `linear-gradient(to right, #ff6200 1px, transparent 1px), linear-gradient(to bottom, #ff6200 1px, transparent 1px)`,
          transform: "perspective(500px) rotateX(60deg)",
          maskImage: "linear-gradient(to top, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)"
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-dark">
            {lang === "de" ? "Oder senden Sie uns eine Nachricht" : "Or send us a message"}
          </h2>
          <p className="text-ink-secondary mt-4 text-base sm:text-lg">
            {lang === "de"
              ? "Erzählen Sie uns von Ihrer Herausforderung. Wir antworten innerhalb von 24 Stunden mit einer kostenfreien Einschätzung, wie KI-Agenten unterstützen können."
              : "Tell us about your challenge. We'll respond within 24 hours with a free assessment of how AI agents can help."}
          </p>
        </div>

        {/* Contact Form Box Container */}
        <div className="bg-white border border-gray-100 rounded-3.5xl p-6 sm:p-10 shadow-lg max-w-2xl mx-auto relative">
          <AnimatePresence mode="wait">
            {!isSent ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  
                  {/* Name field */}
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-1.5 pl-0.5">
                      {lang === "de" ? "Name" : "Name"}
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 text-neutral-400">
                        <User className="w-4 h-4 text-[#ff6200]" />
                      </span>
                      <input
                        type="text"
                        id="contact-name"
                        required
                        placeholder={lang === "de" ? "Ihr vollständiger Name" : "Your full name"}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full text-sm py-3.5 pl-11 pr-4 rounded-2xl bg-neutral-50/70 border border-gray-200/85 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/40 focus:border-[#ff6200]/50 hover:bg-neutral-50"
                      />
                    </div>
                  </div>

                  {/* Work Email field */}
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-1.5 pl-0.5">
                      {lang === "de" ? "Geschäftliche E-Mail" : "Work Email"}
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 text-neutral-400">
                        <Mail className="w-4 h-4 text-[#ff6200]" />
                      </span>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-sm py-3.5 pl-11 pr-4 rounded-2xl bg-neutral-50/70 border border-gray-200/85 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/40 focus:border-[#ff6200]/50 hover:bg-neutral-50"
                      />
                    </div>
                  </div>

                </div>

                {/* Company name field */}
                <div>
                  <label htmlFor="contact-company" className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-1.5 pl-0.5">
                    {lang === "de" ? "Unternehmen" : "Company"}
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 text-neutral-400">
                      <Building className="w-4 h-4 text-[#ff6200]" />
                    </span>
                    <input
                      type="text"
                      id="contact-company"
                      required
                      placeholder={lang === "de" ? "Name Ihres Unternehmens" : "Your company name"}
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full text-sm py-3.5 pl-11 pr-4 rounded-2xl bg-neutral-50/70 border border-gray-200/85 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/40 focus:border-[#ff6200]/50 hover:bg-neutral-50"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="contact-message" className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-1.5 pl-0.5">
                    {lang === "de" ? "Erzählen Sie uns von Ihrem Projekt" : "Tell Us About Your Project"}
                  </label>
                  <div className="relative flex items-start">
                    <span className="absolute left-4 top-3.5 text-neutral-400">
                      <MessageSquare className="w-4 h-4 text-[#ff6200]" />
                    </span>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder={lang === "de" ? "Welche Kernabläufe möchten Sie automatisieren? Auf welchen Kanälen agieren Ihre Kunden? Haben Sie spezifische Systemvorgaben?" : "What processes would you like to automate? What channels do your customers use? Any specific requirements?"}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-sm py-3.5 pl-11 pr-4 rounded-2xl bg-neutral-50/70 border border-gray-200/85 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/40 focus:border-[#ff6200]/50 hover:bg-neutral-50"
                    />
                  </div>
                </div>

                {/* Privacy GDPR / Policy Consent Switch */}
                <div className="flex items-start gap-3 pl-0.5">
                  <input
                    type="checkbox"
                    id="gdpr-consent"
                    required
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="w-4 h-4 text-[#ff6200] accent-[#ff6200] rounded border-gray-300 mt-1 cursor-pointer focus:ring-[#ff6200]/40"
                  />
                  <label htmlFor="gdpr-consent" className="text-xs sm:text-sm text-ink-secondary leading-relaxed cursor-pointer select-none">
                    {lang === "de" ? (
                      <>
                        Ich stimme zu, dass meine Daten zur Bearbeitung meiner Anfrage verarbeitet werden.{" "}
                        <span className="text-[#ff6200] hover:underline underline-offset-2">Datenschutzrichtlinie lesen</span>
                      </>
                    ) : (
                      <>
                        I agree that my data will be processed to respond to my request.{" "}
                        <span className="text-[#ff6200] hover:underline underline-offset-2">Read our Privacy Policy</span>
                      </>
                    )}
                    <span className="inline-flex items-center ml-1">
                      <Shield className="w-3.5 h-3.5 text-[#ff6200]" />
                    </span>
                  </label>
                </div>

                {/* Submit trigger button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-[#ff6200] hover:bg-[#e05600] disabled:opacity-50 text-white font-semibold text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-[#ff6200]/20 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                  >
                    {submitting ? (
                      lang === "de" ? "Wird gesendet..." : "Submitting..."
                    ) : (
                      <>
                        {lang === "de" ? "Nachricht senden" : "Send My Request"}
                        <Send className="w-4 h-4 ml-0.5" />
                      </>
                    )}
                  </button>
                </div>

              </motion.form>
            ) : (
              <motion.div
                key="contact-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-500 shadow-inner">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-ink-dark">
                    {lang === "de" ? "Anfrage erfolgreich übermittelt!" : "Message successfully dispatched!"}
                  </h3>
                  <p className="text-sm text-ink-secondary mt-3 max-w-sm mx-auto">
                    {lang === "de" 
                      ? "Vielen Dank! Unser Team prüft Ihr Vorhaben und wird sich innerhalb von 12 bis 14 Stunden bei Ihnen melden."
                      : "Thank you! Our AI experts will analyze your specifications and respond to you within the business 24h cycle."}
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSent(false);
                      setFormData({ name: "", email: "", company: "", message: "", consent: false });
                    }}
                    className="px-6 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-ink-dark text-xs font-semibold rounded-full transition-all cursor-pointer"
                  >
                    {lang === "de" ? "Neue Nachricht schreiben" : "Write another message"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
