"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface EnvelopeSceneProps {
  onOpen: () => void;
}

export default function EnvelopeScene({ onOpen }: EnvelopeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tapTextRef = useRef<HTMLParagraphElement>(null);
  const crackRef = useRef<HTMLDivElement>(null);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    // Entrance animation
    const tl = gsap.timeline({ delay: 0.5 });
    tl.fromTo(
      envelopeRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.4, ease: "power3.out" }
    ).fromTo(
      tapTextRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );

    // Pulse tap text
    gsap.to(tapTextRef.current, {
      opacity: 0.4,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: "sine.inOut",
      delay: 2,
    });
  }, []);

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onOpen, 400);
      },
    });

    // Hide tap text
    tl.to(tapTextRef.current, { opacity: 0, duration: 0.3 });

    // Crack animation on seal
    tl.to(crackRef.current, { opacity: 1, scale: 1.3, duration: 0.15, ease: "power4.out" }, "-=0.1");
    tl.to(sealRef.current, {
      scale: 1.2,
      duration: 0.1,
      ease: "power4.out",
    }, "<");
    tl.to(sealRef.current, {
      scale: 0,
      opacity: 0,
      rotation: 15,
      duration: 0.35,
      ease: "power3.in",
    });
    tl.to(crackRef.current, { opacity: 0, duration: 0.2 }, "<");

    // Open flap
    tl.to(flapRef.current, {
      rotateX: -180,
      duration: 0.7,
      ease: "power2.inOut",
      transformOrigin: "top center",
    });

    // Card slides up
    tl.fromTo(
      cardRef.current,
      { y: 0, opacity: 1 },
      { y: -220, opacity: 0.9, duration: 0.9, ease: "power3.out" },
      "-=0.2"
    );

    // Envelope fades and shrinks
    tl.to(
      envelopeRef.current,
      { y: 60, opacity: 0, scale: 0.85, duration: 0.7, ease: "power3.in" },
      "-=0.3"
    );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] cursor-pointer"
      onClick={handleClick}
      role="button"
      aria-label="Open invitation"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: "600px",
            height: "400px",
            background: "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Envelope wrapper */}
      <div ref={envelopeRef} className="relative" style={{ opacity: 0 }}>
        {/* Envelope body */}
        <div
          className="relative"
          style={{
            width: "min(380px, 90vw)",
            height: "min(280px, 66vw)",
          }}
        >
          {/* Back of envelope */}
          <div
            className="absolute inset-0 rounded-sm"
            style={{
              background: "linear-gradient(145deg, #1c1c1c 0%, #0f0f0f 100%)",
              border: "1px solid rgba(201,168,76,0.25)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(201,168,76,0.1)",
            }}
          />

          {/* Envelope inner shadow lines (V-shape) */}
          <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
            {/* Bottom-left diagonal */}
            <div
              className="absolute bottom-0 left-0 w-full h-full"
              style={{
                background:
                  "linear-gradient(to top right, rgba(201,168,76,0.07) 0%, transparent 50%)",
              }}
            />
            {/* Bottom-right diagonal */}
            <div
              className="absolute bottom-0 right-0 w-full h-full"
              style={{
                background:
                  "linear-gradient(to top left, rgba(201,168,76,0.07) 0%, transparent 50%)",
              }}
            />

            {/* Center diamond fold lines */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 380 280"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="280" x2="190" y2="140" stroke="rgba(201,168,76,0.15)" strokeWidth="0.5" />
              <line x1="380" y1="280" x2="190" y2="140" stroke="rgba(201,168,76,0.15)" strokeWidth="0.5" />
              <line x1="0" y1="0" x2="190" y2="140" stroke="rgba(201,168,76,0.08)" strokeWidth="0.5" />
              <line x1="380" y1="0" x2="190" y2="140" stroke="rgba(201,168,76,0.08)" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Envelope flap (top) */}
          <div
            ref={flapRef}
            className="absolute left-0 right-0 top-0 overflow-hidden"
            style={{
              height: "50%",
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              zIndex: 10,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(160deg, #222222 0%, #141414 100%)",
                borderLeft: "1px solid rgba(201,168,76,0.2)",
                borderRight: "1px solid rgba(201,168,76,0.2)",
                borderTop: "1px solid rgba(201,168,76,0.25)",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
          </div>

          {/* Card peeking out */}
          <div
            ref={cardRef}
            className="absolute left-4 right-4 bottom-4 top-8 overflow-hidden"
            style={{
              background: "linear-gradient(160deg, #fefefe 0%, #f8f4ef 100%)",
              borderRadius: "2px",
              zIndex: 5,
            }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-1 px-4">
              <div style={{ color: "#C9A84C", fontSize: "clamp(9px, 2vw, 12px)", letterSpacing: "0.3em", fontFamily: "var(--font-cormorant)" }}>
                YOU ARE INVITED
              </div>
              <div style={{ color: "#1a1a1a", fontSize: "clamp(14px, 4vw, 20px)", fontFamily: "var(--font-great-vibes)" }}>
                Mahmoud & Shahd
              </div>
              <div style={{ color: "#888", fontSize: "clamp(8px, 1.8vw, 10px)", letterSpacing: "0.2em" }}>
                SEPTEMBER 3, 2027
              </div>
            </div>
          </div>

          {/* Wax seal */}
          <div
            ref={sealRef}
            className="absolute z-20"
            style={{
              top: "calc(50% - 36px)",
              left: "calc(50% - 36px)",
            }}
          >
            {/* Outer ring */}
            <div
              className="flex items-center justify-center"
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #d4a843, #8B5E0A, #5a3a04)",
                boxShadow:
                  "0 4px 20px rgba(0,0,0,0.6), 0 0 0 2px rgba(201,168,76,0.3), inset 0 1px 2px rgba(255,220,100,0.3)",
                position: "relative",
              }}
            >
              {/* Inner texture ring */}
              <div
                style={{
                  position: "absolute",
                  inset: "4px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,200,80,0.25)",
                }}
              />
              {/* Text */}
              <div
                className="flex flex-col items-center justify-center text-center leading-none"
                style={{ zIndex: 1 }}
              >
                <span
                  style={{
                    color: "rgba(255,235,180,0.95)",
                    fontSize: "14px",
                    fontFamily: "var(--font-playfair)",
                    fontStyle: "italic",
                    letterSpacing: "1px",
                  }}
                >
                  M ♥ S
                </span>
              </div>
            </div>

            {/* Crack overlay */}
            <div
              ref={crackRef}
              className="absolute inset-0 flex items-center justify-center"
              style={{ opacity: 0 }}
            >
              <svg viewBox="0 0 72 72" width="72" height="72">
                <line x1="36" y1="10" x2="42" y2="36" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
                <line x1="36" y1="10" x2="28" y2="38" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
                <line x1="42" y1="36" x2="55" y2="55" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" />
                <line x1="28" y1="38" x2="16" y2="58" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Tap to open */}
      <p
        ref={tapTextRef}
        className="mt-10 text-center tracking-[0.4em] uppercase"
        style={{
          color: "rgba(201,168,76,0.7)",
          fontSize: "clamp(10px, 2.5vw, 13px)",
          fontFamily: "var(--font-cormorant)",
          opacity: 0,
        }}
      >
        Tap to Open
      </p>
    </div>
  );
}
