"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll("[data-reveal]");
    if (!els) return;

    gsap.fromTo(
      els,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.18,
        ease: "power3.out",
        delay: 0.2,
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Corner ornaments */}
      <svg
        className="absolute top-8 left-8 opacity-20"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M2 2 L30 2 M2 2 L2 30" stroke="#C9A84C" strokeWidth="0.8" />
        <path d="M8 8 L22 8 M8 8 L8 22" stroke="#C9A84C" strokeWidth="0.5" />
      </svg>
      <svg
        className="absolute top-8 right-8 opacity-20"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M58 2 L30 2 M58 2 L58 30" stroke="#C9A84C" strokeWidth="0.8" />
        <path d="M52 8 L38 8 M52 8 L52 22" stroke="#C9A84C" strokeWidth="0.5" />
      </svg>
      <svg
        className="absolute bottom-8 left-8 opacity-20"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M2 58 L30 58 M2 58 L2 30" stroke="#C9A84C" strokeWidth="0.8" />
        <path d="M8 52 L22 52 M8 52 L8 38" stroke="#C9A84C" strokeWidth="0.5" />
      </svg>
      <svg
        className="absolute bottom-8 right-8 opacity-20"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M58 58 L30 58 M58 58 L58 30" stroke="#C9A84C" strokeWidth="0.8" />
        <path d="M52 52 L38 52 M52 52 L52 38" stroke="#C9A84C" strokeWidth="0.5" />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto gap-6">
        {/* Eyebrow */}
        <p
          data-reveal
          className="tracking-[0.5em] uppercase text-xs opacity-0"
          style={{ color: "rgba(201,168,76,0.7)", fontFamily: "var(--font-cormorant)" }}
        >
          The Wedding of
        </p>

        {/* Names */}
        <h1
          data-reveal
          className="opacity-0"
          style={{
            fontFamily: "var(--font-great-vibes)",
            fontSize: "clamp(52px, 14vw, 96px)",
            color: "#FFFFFF",
            lineHeight: 1.1,
            letterSpacing: "0.01em",
          }}
        >
          Mahmoud
        </h1>

        {/* Heart divider */}
        <div data-reveal className="flex items-center gap-4 opacity-0">
          <div className="section-divider" style={{ width: "80px" }} />
          <span style={{ color: "#C9A84C", fontSize: "22px" }}>♥</span>
          <div className="section-divider" style={{ width: "80px" }} />
        </div>

        <h1
          data-reveal
          className="opacity-0"
          style={{
            fontFamily: "var(--font-great-vibes)",
            fontSize: "clamp(52px, 14vw, 96px)",
            color: "#FFFFFF",
            lineHeight: 1.1,
            letterSpacing: "0.01em",
          }}
        >
          Shahd
        </h1>

        {/* Tagline */}
        <p
          data-reveal
          className="mt-4 opacity-0"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(15px, 3.5vw, 20px)",
            color: "rgba(255,255,255,0.55)",
            fontStyle: "italic",
            letterSpacing: "0.05em",
          }}
        >
          Together with their families
        </p>

        <p
          data-reveal
          className="opacity-0"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(13px, 3vw, 17px)",
            color: "rgba(255,255,255,0.45)",
            letterSpacing: "0.08em",
          }}
        >
          invite you to celebrate their wedding
        </p>

        {/* Date pill */}
        <div
          data-reveal
          className="mt-6 px-8 py-3 opacity-0"
          style={{
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "40px",
            background: "rgba(201,168,76,0.05)",
          }}
        >
          <p
            className="tracking-[0.4em] uppercase"
            style={{
              color: "rgba(201,168,76,0.8)",
              fontSize: "clamp(10px, 2.5vw, 13px)",
              fontFamily: "var(--font-cormorant)",
            }}
          >
            September 3, 2027 · 7:00 PM
          </p>
        </div>

        {/* Scroll cue */}
        <div data-reveal className="mt-12 opacity-0 flex flex-col items-center gap-2">
          <span
            style={{
              color: "rgba(255,255,255,0.2)",
              fontSize: "10px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              fontFamily: "var(--font-cormorant)",
            }}
          >
            Scroll
          </span>
          <div
            className="w-px h-10"
            style={{
              background:
                "linear-gradient(to bottom, rgba(201,168,76,0.4), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
