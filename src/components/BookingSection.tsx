import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, CheckCircle, ArrowRight, Sparkles, User, Mail, Building } from "lucide-react";

interface BookingSectionProps {
  lang: "en" | "de";
}

export default function BookingSection({ lang }: BookingSectionProps) {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });
  const [isBooked, setIsBooked] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const days = [
    { id: "mon", label: lang === "de" ? "Mo, 8. Juni" : "Mon, Jun 8", slots: ["10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"] },
    { id: "tue", label: lang === "de" ? "Di, 9. Juni" : "Tue, Jun 9", slots: ["9:00 AM", "11:00 AM", "1:30 PM", "3:00 PM"] },
    { id: "wed", label: lang === "de" ? "Mi, 10. Juni" : "Wed, Jun 10", slots: ["10:30 AM", "2:30 PM", "4:00 PM", "5:00 PM"] },
    { id: "thu", label: lang === "de" ? "Do, 11. Juni" : "Thu, Jun 11", slots: ["9:30 AM", "11:30 AM", "3:35 PM", "4:30 PM"] },
    { id: "fri", label: lang === "de" ? "Fr, 12. Juni" : "Fri, Jun 12", slots: ["10:00 AM", "1:00 PM", "2:30 PM", "3:30 PM"] },
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !selectedTime || !formData.name || !formData.email) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setIsBooked(true);
    }, 1200);
  };

  const activeDayObj = days.find((d) => d.id === selectedDay);

  return (
    <section id="booking" className="w-full bg-slate-50 py-24 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/5 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {lang === "de" ? "Erstgespräch buchen" : "Discovery Call"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-dark mt-4">
            {lang === "de" ? "Buchen Sie ein kostenloses Erstgespräch" : "Book a free discovery call"}
          </h2>
          <p className="text-ink-secondary mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === "de"
              ? "Wählen Sie ein passendes Zeitfenster aus. Wir besprechen Ihr Projekt im Detail und zeigen Ihnen, wie Ihre benutzerdefinierten KI-Agenten aussehen – völlig unverbindlich."
              : "Pick a time that works for you. We'll discuss your project and show you exactly how AI agents can help — no commitment."}
          </p>
        </div>

        {/* Dynamic Booking Window Container */}
        <div className="bg-white border border-gray-100 rounded-3.5xl p-6 sm:p-10 shadow-lg max-w-3xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff6200]/4 rounded-full blur-2xl pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {!isBooked ? (
              <motion.div
                key="booking-flow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* FLOW STEP 1: Select Day */}
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-secondary mb-4.5 flex items-center gap-2">
                    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[#ff6200]/10 text-[#ff6200] text-xs font-bold">1</span>
                    {lang === "de" ? "Wählen Sie einen Wunschtag" : "Select a business day"}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {days.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setSelectedDay(d.id);
                          setSelectedTime(null);
                        }}
                        className={`py-3.5 px-2 rounded-2xl border text-center transition-all duration-200 cursor-pointer ${selectedDay === d.id ? "bg-ink-dark text-white border-ink-dark shadow-sm" : "bg-neutral-50 hover:bg-neutral-100/70 text-ink-dark border-gray-200/60"}`}
                      >
                        <span className="block text-xs font-mono font-medium opacity-65 uppercase tracking-wide">
                          {d.id}
                        </span>
                        <span className="block text-sm font-semibold mt-1">
                          {d.label.split(",")[1]?.trim() || d.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* FLOW STEP 2: Select Time Slot */}
                <AnimatePresence>
                  {selectedDay && activeDayObj && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-secondary mb-4 flex items-center gap-2">
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[#ff6200]/10 text-[#ff6200] text-xs font-bold">2</span>
                        {lang === "de" ? "Wählen Sie ein freies Zeitfenster" : "Select an available time slot"}
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {activeDayObj.slots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-3 px-1 rounded-2xl border text-center font-mono text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${selectedTime === slot ? "bg-[#ff6200] text-white border-[#ff6200] shadow-sm" : "bg-white hover:bg-neutral-50 text-ink-dark border-gray-200"}`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            {slot}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* FLOW STEP 3: Enter Information */}
                <AnimatePresence>
                  {selectedDay && selectedTime && (
                    <motion.form
                      onSubmit={handleBookingSubmit}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-secondary mb-4.5 flex items-center gap-2 border-t border-gray-100 pt-6">
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[#ff6200]/10 text-[#ff6200] text-xs font-bold">3</span>
                        {lang === "de" ? "Ihre Kontaktinformationen" : "Enter your company contact details"}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5">
                        <div className="relative">
                          <label className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-1.5 pl-0.5">
                            {lang === "de" ? "Ihr Name" : "Your Name"}
                          </label>
                          <div className="relative flex items-center">
                            <span className="absolute left-4.5 text-neutral-400">
                              <User className="w-4 h-4" />
                            </span>
                            <input
                              type="text"
                              required
                              placeholder={lang === "de" ? "Vollständiger Name" : "Full Name"}
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="w-full text-sm py-3.5 pl-11.5 pr-4 rounded-2xl bg-neutral-50/70 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/40 focus:border-[#ff6200]/50"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-1.5 pl-0.5">
                            {lang === "de" ? "E-Mail-Adresse" : "Work Email"}
                          </label>
                          <div className="relative flex items-center">
                            <span className="absolute left-4.5 text-neutral-400">
                              <Mail className="w-4 h-4" />
                            </span>
                            <input
                              type="email"
                              required
                              placeholder="you@company.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full text-sm py-3.5 pl-11.5 pr-4 rounded-2xl bg-neutral-50/70 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/40 focus:border-[#ff6200]/50"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-1.5 pl-0.5">
                            {lang === "de" ? "Unternehmen" : "Company"}
                          </label>
                          <div className="relative flex items-center">
                            <span className="absolute left-4.5 text-neutral-400">
                              <Building className="w-4 h-4" />
                            </span>
                            <input
                              type="text"
                              required
                              placeholder={lang === "de" ? "Firmenname" : "Company Name"}
                              value={formData.company}
                              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                              className="w-full text-sm py-3.5 pl-11.5 pr-4 rounded-2xl bg-neutral-50/70 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/40 focus:border-[#ff6200]/50"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 bg-ink-dark hover:bg-[#ff6200] text-white font-semibold rounded-full transition-all duration-300 shadow-md hover:shadow-[#ff6200]/25 text-sm cursor-pointer disabled:opacity-50"
                        >
                          {submitting ? (
                            lang === "de" ? "Wird gebucht..." : "Booking call..."
                          ) : (
                            <>
                              {lang === "de" ? "Erstgespräch bestätigen" : "Confirm Discovery Call"}
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto shadow-inner text-green-500">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-ink-dark">
                    {lang === "de" ? "Termin erfolgreich vereinbart!" : "Your call is confirmed!"}
                  </h3>
                  <p className="text-sm text-ink-secondary mt-2.5 max-w-md mx-auto">
                    {lang === "de"
                      ? `Hallo ${formData.name}, wir freuen uns auf unser Gespräch am ${activeDayObj?.label} um ${selectedTime}. Eine Bestätigung wurde an ${formData.email} gesendet.`
                      : `Hi ${formData.name}, we've scheduled your discovery call for ${activeDayObj?.label} at ${selectedTime}. A calendar invitation has been dispatched to ${formData.email}.`}
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsBooked(false);
                      setSelectedDay(null);
                      setSelectedTime(null);
                      setFormData({ name: "", email: "", company: "" });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-ink-dark text-sm font-semibold rounded-full transition-all cursor-pointer"
                  >
                    {lang === "de" ? "Anderen Termin buchen" : "Schedule another conversation"}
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
