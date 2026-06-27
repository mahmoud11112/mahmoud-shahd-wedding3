"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const wedding = new Date("2027-09-03T19:00:00").getTime();
  const now = Date.now();
  const diff = Math.max(0, wedding - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function CountdownSection() {
  const [time, setTime] = useState<TimeLeft>(getTimeLeft());
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-countdown-reveal]",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section
      ref={sectionRef}
      id="countdown"
      className="py-28 px-6 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(201,168,76,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto text-center">
        {/* Label */}
        <p
          data-countdown-reveal
          className="tracking-[0.5em] uppercase mb-4 opacity-0"
          style={{
            color: "rgba(201,168,76,0.6)",
            fontSize: "11px",
            fontFamily: "var(--font-cormorant)",
          }}
        >
          Counting Down To
        </p>
        <h2
          data-countdown-reveal
          className="mb-3 opacity-0"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(22px, 5vw, 36px)",
            color: "rgba(255,255,255,0.9)",
            fontStyle: "italic",
            fontWeight: 400,
          }}
        >
          Our Wedding Day
        </h2>
        <div data-countdown-reveal className="section-divider mb-12 opacity-0" />

        {/* Digits */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {units.map((unit, i) => (
            <div key={unit.label} className="flex items-center">
              <div
                data-countdown-reveal
                className="opacity-0"
                style={{ minWidth: "clamp(70px, 16vw, 110px)" }}
              >
                {/* Digit card */}
                <div
                  className="relative mb-3"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: "4px",
                    padding: "clamp(12px, 3vw, 24px) clamp(8px, 2vw, 16px)",
                    boxShadow:
                      "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(201,168,76,0.05)",
                  }}
                >
                  <span
                    className="countdown-digit block"
                    style={{
                      fontFamily: "var(--font-playfair)",
                      fontSize: "clamp(36px, 8vw, 64px)",
                      color: "white",
                      fontWeight: 400,
                      lineHeight: 1,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {pad(unit.value)}
                  </span>
                  {/* Shine */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(201,168,76,0.06) 0%, transparent 60%)",
                      borderRadius: "4px",
                    }}
                  />
                </div>

                <p
                  className="tracking-[0.3em] uppercase"
                  style={{
                    color: "rgba(201,168,76,0.6)",
                    fontSize: "clamp(8px, 1.8vw, 11px)",
                    fontFamily: "var(--font-cormorant)",
                  }}
                >
                  {unit.label}
                </p>
              </div>

              {/* Colon separator */}
              {i < units.length - 1 && (
                <span
                  className="mb-8 mx-1"
                  style={{
                    color: "rgba(201,168,76,0.3)",
                    fontSize: "clamp(20px, 4vw, 36px)",
                    fontFamily: "var(--font-playfair)",
                  }}
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Date display */}
        <p
          data-countdown-reveal
          className="mt-10 opacity-0"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.3)",
            fontSize: "clamp(14px, 3vw, 18px)",
            letterSpacing: "0.1em",
          }}
        >
          Thursday, September 3rd, 2027 · 7:00 PM
        </p>
      </div>
    </section>
  );
}
