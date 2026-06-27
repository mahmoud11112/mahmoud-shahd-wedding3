"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  name: string;
  attending: "yes" | "no" | "";
  guests: string;
  message: string;
}

export default function RsvpSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    attending: "",
    guests: "1",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-rsvp-reveal]",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = () => {
    if (!form.name.trim() || !form.attending) return;
    setSubmittedName(form.name.trim());
    setSubmitted(true);
  };

  const handleBack = () => {
    setSubmitted(false);
    setForm({ name: "", attending: "", guests: "1", message: "" });
  };

  const inputClass =
    "rsvp-input w-full px-5 py-4 rounded-sm text-sm placeholder:text-white/20";
  const inputStyle = {
    fontFamily: "var(--font-cormorant)",
    fontSize: "16px",
    letterSpacing: "0.02em",
  };

  return (
    <>
      {/* Thank You Overlay */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
            style={{ background: "#0A0A0A" }}
          >
            {/* Ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)",
              }}
            />

            {/* Sparkles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  background: "#C9A84C",
                  top: `${20 + Math.random() * 60}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                  y: [0, -30 - Math.random() * 40],
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  delay: 0.3 + i * 0.12,
                  ease: "easeOut",
                }}
              />
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-center max-w-lg mx-auto"
            >
              {/* Golden ring ornament */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex justify-center mb-8"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{
                    border: "1px solid rgba(201,168,76,0.4)",
                    background: "rgba(201,168,76,0.05)",
                    boxShadow: "0 0 40px rgba(201,168,76,0.15)",
                  }}
                >
                  <span style={{ color: "#C9A84C", fontSize: "28px" }}>♥</span>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="tracking-[0.5em] uppercase mb-4"
                style={{
                  color: "rgba(201,168,76,0.7)",
                  fontSize: "11px",
                  fontFamily: "var(--font-cormorant)",
                }}
              >
                With Gratitude
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                style={{
                  fontFamily: "var(--font-great-vibes)",
                  fontSize: "clamp(52px, 12vw, 80px)",
                  color: "white",
                  lineHeight: 1.1,
                  marginBottom: "8px",
                }}
              >
                Thank You
              </motion.h2>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="section-divider my-6"
              />

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(15px, 3.5vw, 20px)",
                  color: "rgba(255,255,255,0.6)",
                  fontStyle: "italic",
                  lineHeight: 1.7,
                }}
              >
                Dear {submittedName},
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.7 }}
                className="mt-4"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(15px, 3.5vw, 20px)",
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.7,
                }}
              >
                Thank you for confirming your response.
                <br />
                {form.attending === "yes"
                  ? "We can't wait to celebrate with you."
                  : "We'll miss you and hold you in our hearts."}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.7 }}
                className="mt-8"
                style={{
                  fontFamily: "var(--font-great-vibes)",
                  fontSize: "clamp(22px, 5vw, 34px)",
                  color: "rgba(201,168,76,0.7)",
                }}
              >
                Mahmoud ♥ Shahd
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                onClick={handleBack}
                className="mt-12 px-10 py-3.5 transition-all duration-300 hover:scale-105"
                style={{
                  border: "1px solid rgba(201,168,76,0.4)",
                  borderRadius: "2px",
                  color: "rgba(201,168,76,0.8)",
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  background: "rgba(201,168,76,0.04)",
                }}
              >
                Back to Invitation
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RSVP Section */}
      <section
        ref={sectionRef}
        id="rsvp"
        className="py-28 px-6"
        style={{ background: "#0d0d0d" }}
      >
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <p
              data-rsvp-reveal
              className="tracking-[0.5em] uppercase mb-4 opacity-0"
              style={{
                color: "rgba(201,168,76,0.6)",
                fontSize: "11px",
                fontFamily: "var(--font-cormorant)",
              }}
            >
              Kindly Reply
            </p>
            <h2
              data-rsvp-reveal
              className="mb-3 opacity-0"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(24px, 5vw, 40px)",
                color: "rgba(255,255,255,0.9)",
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              RSVP
            </h2>
            <div data-rsvp-reveal className="section-divider opacity-0" />
            <p
              data-rsvp-reveal
              className="mt-5 opacity-0"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontSize: "clamp(14px, 3vw, 17px)",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              Please respond by August 1, 2027
            </p>
          </div>

          {/* Form */}
          <div
            data-rsvp-reveal
            className="opacity-0 space-y-5"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: "4px",
              padding: "clamp(24px, 6vw, 48px)",
            }}
          >
            {/* Name */}
            <div>
              <label
                className="block mb-2"
                style={{
                  color: "rgba(201,168,76,0.6)",
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-cormorant)",
                }}
              >
                Full Name *
              </label>
              <input
                type="text"
                className={inputClass}
                style={inputStyle}
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            {/* Attendance */}
            <div>
              <label
                className="block mb-3"
                style={{
                  color: "rgba(201,168,76,0.6)",
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-cormorant)",
                }}
              >
                Will You Attend? *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["yes", "no"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setForm({ ...form, attending: opt })}
                    className="py-3.5 transition-all duration-300"
                    style={{
                      border:
                        form.attending === opt
                          ? "1px solid rgba(201,168,76,0.7)"
                          : "1px solid rgba(201,168,76,0.2)",
                      borderRadius: "2px",
                      background:
                        form.attending === opt
                          ? "rgba(201,168,76,0.12)"
                          : "rgba(255,255,255,0.02)",
                      color:
                        form.attending === opt
                          ? "rgba(201,168,76,0.9)"
                          : "rgba(255,255,255,0.4)",
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "14px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                    }}
                  >
                    {opt === "yes" ? "✓  Joyfully Accepts" : "✗  Regretfully Declines"}
                  </button>
                ))}
              </div>
            </div>

            {/* Number of guests — only if attending */}
            {form.attending === "yes" && (
              <div>
                <label
                  className="block mb-2"
                  style={{
                    color: "rgba(201,168,76,0.6)",
                    fontSize: "10px",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-cormorant)",
                  }}
                >
                  Number of Guests
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  className={inputClass}
                  style={inputStyle}
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                />
              </div>
            )}

            {/* Message */}
            <div>
              <label
                className="block mb-2"
                style={{
                  color: "rgba(201,168,76,0.6)",
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-cormorant)",
                }}
              >
                Message (Optional)
              </label>
              <textarea
                rows={4}
                className={inputClass}
                style={{ ...inputStyle, resize: "none" }}
                placeholder="Write a personal message to the couple..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            {/* Submit */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!form.name.trim() || !form.attending}
              className="w-full py-4 mt-2 transition-all duration-300 hover:scale-[1.02] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                background:
                  "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(201,168,76,0.08) 100%)",
                border: "1px solid rgba(201,168,76,0.5)",
                borderRadius: "2px",
                color: "rgba(201,168,76,0.9)",
                fontFamily: "var(--font-cormorant)",
                fontSize: "13px",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
              }}
            >
              Confirm Response
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
