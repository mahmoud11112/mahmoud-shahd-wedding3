"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DressCodeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-dc-reveal]",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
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

  return (
    <section
      ref={sectionRef}
      id="dress-code"
      className="py-28 px-6"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p
          data-dc-reveal
          className="tracking-[0.5em] uppercase mb-4 opacity-0"
          style={{
            color: "rgba(201,168,76,0.6)",
            fontSize: "11px",
            fontFamily: "var(--font-cormorant)",
          }}
        >
          Dress Code
        </p>
        <h2
          data-dc-reveal
          className="mb-3 opacity-0"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(24px, 5vw, 40px)",
            color: "rgba(255,255,255,0.9)",
            fontStyle: "italic",
            fontWeight: 400,
          }}
        >
          Black & White Formal
        </h2>
        <div data-dc-reveal className="section-divider mb-14 opacity-0" />

        {/* Cards */}
        <div
          data-dc-reveal
          className="grid grid-cols-2 gap-6 max-w-md mx-auto opacity-0"
        >
          {/* Black */}
          <div
            className="flex flex-col items-center gap-4 p-8"
            style={{
              background: "rgba(0,0,0,0.6)",
              border: "1px solid rgba(201,168,76,0.2)",
              borderRadius: "4px",
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(10,10,10,0.9)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              {/* Tuxedo icon */}
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 4 L10 10 L14 14 L18 10 Z"
                  fill="rgba(201,168,76,0.7)"
                />
                <path
                  d="M10 10 C8 12 7 16 7 22 L21 22 C21 16 20 12 18 10"
                  fill="rgba(201,168,76,0.25)"
                  stroke="rgba(201,168,76,0.5)"
                  strokeWidth="0.5"
                />
                <rect x="12" y="4" width="4" height="2" rx="1" fill="rgba(201,168,76,0.5)" />
              </svg>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "16px",
                  color: "rgba(255,255,255,0.85)",
                  fontStyle: "italic",
                  marginBottom: "4px",
                }}
              >
                Gentlemen
              </p>
              <p
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "12px",
                  color: "rgba(201,168,76,0.5)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                Black Tie
              </p>
            </div>
          </div>

          {/* White */}
          <div
            className="flex flex-col items-center gap-4 p-8"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(201,168,76,0.2)",
              borderRadius: "4px",
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              {/* Dress icon */}
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 2 C12 2 11 4 11 6 L14 10 L17 6 C17 4 16 2 14 2Z"
                  fill="rgba(201,168,76,0.7)"
                />
                <path
                  d="M11 6 L8 10 L4 24 L24 24 L20 10 L17 6"
                  fill="rgba(201,168,76,0.15)"
                  stroke="rgba(201,168,76,0.5)"
                  strokeWidth="0.5"
                />
              </svg>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "16px",
                  color: "rgba(255,255,255,0.85)",
                  fontStyle: "italic",
                  marginBottom: "4px",
                }}
              >
                Ladies
              </p>
              <p
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "12px",
                  color: "rgba(201,168,76,0.5)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                Formal Gown
              </p>
            </div>
          </div>
        </div>

        {/* Note */}
        <p
          data-dc-reveal
          className="mt-10 opacity-0"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontSize: "clamp(14px, 3vw, 17px)",
            color: "rgba(255,255,255,0.35)",
            letterSpacing: "0.04em",
          }}
        >
          We kindly request guests to dress in black, white, or neutral tones.
          <br />
          Let's make this evening as elegant as possible.
        </p>

        {/* Palette swatches */}
        <div data-dc-reveal className="flex justify-center gap-3 mt-8 opacity-0">
          {[
            { color: "#0A0A0A", label: "Noir" },
            { color: "#2a2a2a", label: "Charcoal" },
            { color: "#FFFFFF", label: "White" },
            { color: "#E8D5A3", label: "Champagne" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1.5">
              <div
                className="w-8 h-8 rounded-full"
                style={{
                  background: s.color,
                  border: "1px solid rgba(201,168,76,0.2)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "9px",
                  color: "rgba(255,255,255,0.25)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
