"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function VenueSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-venue-reveal]",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.15,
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

  const mapsUrl =
    "https://maps.google.com/?q=Lordiana+Hall+Alexandria+Egypt";

  return (
    <section
      ref={sectionRef}
      id="venue"
      className="py-28 px-6"
      style={{
        background:
          "linear-gradient(180deg, #0A0A0A 0%, #0f0f0f 50%, #0A0A0A 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Label */}
        <p
          data-venue-reveal
          className="tracking-[0.5em] uppercase mb-4 opacity-0"
          style={{
            color: "rgba(201,168,76,0.6)",
            fontSize: "11px",
            fontFamily: "var(--font-cormorant)",
          }}
        >
          Where We Celebrate
        </p>
        <h2
          data-venue-reveal
          className="mb-3 opacity-0"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(24px, 5vw, 40px)",
            color: "rgba(255,255,255,0.9)",
            fontStyle: "italic",
            fontWeight: 400,
          }}
        >
          The Venue
        </h2>
        <div data-venue-reveal className="section-divider mb-14 opacity-0" />

        {/* Venue card */}
        <div
          data-venue-reveal
          className="relative overflow-hidden opacity-0"
          style={{
            border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: "8px",
            background: "rgba(255,255,255,0.02)",
            padding: "clamp(40px, 8vw, 72px) clamp(24px, 6vw, 64px)",
          }}
        >
          {/* Gold corner accents */}
          {[
            "top-4 left-4",
            "top-4 right-4",
            "bottom-4 left-4",
            "bottom-4 right-4",
          ].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-5 h-5 opacity-40`}
              style={{
                borderTop:
                  i < 2 ? "1px solid #C9A84C" : "none",
                borderBottom:
                  i >= 2 ? "1px solid #C9A84C" : "none",
                borderLeft:
                  i % 2 === 0 ? "1px solid #C9A84C" : "none",
                borderRight:
                  i % 2 !== 0 ? "1px solid #C9A84C" : "none",
              }}
            />
          ))}

          {/* Pin icon */}
          <div className="flex justify-center mb-6">
            <div
              className="flex items-center justify-center w-14 h-14 rounded-full"
              style={{
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(201,168,76,0.8)"
                strokeWidth="1.5"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </div>
          </div>

          <h3
            className="mb-2"
            style={{
              fontFamily: "var(--font-great-vibes)",
              fontSize: "clamp(36px, 9vw, 60px)",
              color: "white",
              lineHeight: 1.1,
            }}
          >
            Lordiana Hall
          </h3>

          <div
            className="section-divider my-5"
            style={{ width: "40px" }}
          />

          <p
            className="mb-2"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontSize: "clamp(16px, 3.5vw, 22px)",
              color: "rgba(255,255,255,0.6)",
              letterSpacing: "0.05em",
            }}
          >
            Alexandria, Egypt
          </p>
          <p
            className="mb-10"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(13px, 2.5vw, 16px)",
              color: "rgba(201,168,76,0.6)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Thursday · September 3, 2027 · 7:00 PM
          </p>

          {/* Map button */}
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 transition-all duration-300 hover:scale-105"
            style={{
              border: "1px solid rgba(201,168,76,0.5)",
              borderRadius: "2px",
              color: "rgba(201,168,76,0.9)",
              fontFamily: "var(--font-cormorant)",
              fontSize: "13px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              textDecoration: "none",
              background: "rgba(201,168,76,0.04)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            View on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
