import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MeetingBooking } from "../types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookedMeeting, setBookedMeeting] = useState<MeetingBooking | null>(null);

  const dates = [
    { day: "Wed", date: "Jul 8", full: "Wednesday, July 8, 2026" },
    { day: "Thu", date: "Jul 9", full: "Thursday, July 9, 2026" },
    { day: "Fri", date: "Jul 10", full: "Friday, July 10, 2026" },
    { day: "Mon", date: "Jul 13", full: "Monday, July 13, 2026" },
    { day: "Tue", date: "Jul 14", full: "Tuesday, July 14, 2026" },
  ];

  const timeSlots = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    setStep(2);
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.company) return;

    setIsSubmitting(true);
    // Simulate brief API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const meeting: MeetingBooking = {
      name: form.name,
      email: form.email,
      company: form.company,
      date: selectedDate,
      time: selectedTime,
      notes: form.notes
    };

    setBookedMeeting(meeting);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedDate("");
    setSelectedTime("");
    setForm({ name: "", email: "", company: "", notes: "" });
    setBookedMeeting(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
            id="modal-backdrop"
          />

          {/* Modal Card - Pristine light theme card matching Geometric Balance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] shadow-2xl z-10 text-left font-sans text-slate-900"
            id="modal-container"
          >
            {/* Top blue line highlight */}
            <div className="absolute top-0 left-0 w-full h-[4px] bg-[#0B5C8F]" />

            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4 mt-[4px]">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-black uppercase tracking-wider text-[#111111]">
                  {bookedMeeting ? "Meeting Booked!" : "15-Min Growth Strategy"}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg px-2.5 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
                id="close-modal-btn"
              >
                Close
              </button>
            </div>

            <div className="p-6">
              {!bookedMeeting ? (
                <div>
                  {/* Progress Indicator */}
                  <div className="mb-6 flex items-center justify-center gap-2">
                    <div className={`h-1.5 w-12 rounded-full transition-all duration-300 ${step >= 1 ? 'bg-[#111111]' : 'bg-slate-200'}`} />
                    <div className={`h-1.5 w-12 rounded-full transition-all duration-300 ${step >= 2 ? 'bg-[#111111]' : 'bg-slate-200'}`} />
                  </div>

                  {step === 1 ? (
                    <form onSubmit={handleNext} className="space-y-5">
                      <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Select Date
                        </label>
                        <div className="grid grid-cols-5 gap-2">
                          {dates.map((d) => (
                            <button
                              key={d.date}
                              type="button"
                              onClick={() => setSelectedDate(d.full)}
                              className={`flex flex-col items-center justify-center rounded-xl border p-2.5 transition-all cursor-pointer ${
                                selectedDate === d.full
                                  ? "border-[#111111] bg-slate-50 text-slate-900 font-bold"
                                  : "border-[#E5E7EB] bg-white text-slate-500 hover:border-slate-300 hover:text-slate-900"
                              }`}
                            >
                              <span className="text-[9px] font-bold uppercase tracking-wider">{d.day}</span>
                              <span className="text-sm font-black">{d.date.split(" ")[1]}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Select Time Slot (EST)
                        </label>
                        <div className="grid grid-cols-5 gap-2">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`rounded-lg border py-2 text-center text-xs font-bold transition-all cursor-pointer ${
                                selectedTime === time
                                  ? "border-[#111111] bg-slate-50 text-slate-900"
                                  : "border-[#E5E7EB] bg-white text-slate-500 hover:border-slate-300 hover:text-slate-900"
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button
                          type="submit"
                          disabled={!selectedDate || !selectedTime}
                          className="flex items-center gap-1.5 rounded-lg bg-[#111111] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-black disabled:opacity-40 disabled:hover:bg-[#111111] cursor-pointer"
                          id="booking-step1-next"
                        >
                          Next Step
                        </button>
                      </div>
                    </form>
                  ) : (
                    <form onSubmit={handleBook} className="space-y-4">
                      <div className="rounded-xl bg-[#F8F8F8] p-3 border border-[#E5E7EB] mb-4 flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <span>Date: {selectedDate.split(", ")[1]}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>Time: {selectedTime}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-[10px] text-[#0B5C8F] hover:underline cursor-pointer"
                        >
                          Change
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-600">Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="John Doe"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8F8F8] px-3 py-2 text-xs font-medium text-[#111111] outline-none focus:border-[#111111] focus:bg-white transition-all"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-600">Corporate Email</label>
                          <input
                            type="email"
                            required
                            placeholder="john@agency.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8F8F8] px-3 py-2 text-xs font-medium text-[#111111] outline-none focus:border-[#111111] focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-600">Agency / Company Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Acme Growth Inc"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8F8F8] px-3 py-2 text-xs font-medium text-[#111111] outline-none focus:border-[#111111] focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-600">Outreach Objectives (Optional)</label>
                        <textarea
                          rows={2}
                          placeholder="Currently focusing on landing local services, need consistent high quality leads..."
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8F8F8] px-3 py-2 text-xs font-medium text-[#111111] outline-none resize-none focus:border-[#111111] focus:bg-white transition-all"
                        />
                      </div>

                      <div className="pt-4 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:bg-[#F8F8F8] transition-all cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting || !form.name || !form.email || !form.company}
                          className="flex items-center gap-1.5 rounded-lg bg-[#111111] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-black disabled:opacity-50 cursor-pointer"
                          id="submit-booking-btn"
                        >
                          {isSubmitting ? "Processing..." : "Confirm Strategy Slot"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              ) : (
                <div className="py-6 text-center">
                  <h4 className="font-display text-sm font-black text-[#111111] uppercase tracking-wider">Strategy Call Reserved!</h4>
                  <p className="mt-2 text-xs text-slate-500 font-semibold leading-relaxed max-w-sm mx-auto">
                    We've sent a calendar invite and system confirmation briefing to <span className="text-slate-900 font-extrabold">{bookedMeeting.email}</span>.
                  </p>

                  <div className="mt-6 inline-block rounded-xl border border-[#E5E7EB] bg-[#F8F8F8] p-4 text-left max-w-sm w-full font-mono">
                    <div className="mb-2 text-[10px] font-black text-[#0B5C8F] uppercase tracking-widest">Outreach Session Briefing</div>
                    <div className="space-y-1 text-xs text-slate-700">
                      <div>Date: <span className="text-slate-900 font-bold">{bookedMeeting.date.split(", ")[1]}</span></div>
                      <div>Time: <span className="text-slate-900 font-bold">{bookedMeeting.time} (15 Mins)</span></div>
                      <div className="border-t border-slate-200/60 pt-1.5 mt-1.5 text-[10px] text-slate-400">
                        Host: BreakLead Account Strategy Team
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-center">
                    <button
                      onClick={handleReset}
                      className="rounded-lg bg-[#111111] hover:bg-black px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
                      id="reset-booking-btn"
                    >
                      Done & Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
