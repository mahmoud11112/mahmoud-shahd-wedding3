"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    time: "7:00 PM",
    title: "Wedding Ceremony",
    description: "The sacred union of Mahmoud & Shahd",
    icon: "💍",
  },
  {
    time: "7:45 PM",
    title: "Reception",
    description: "Welcome guests & cocktail hour",
    icon: "🥂",
  },
  {
    time: "9:00 PM",
    title: "Dinner",
    description: "A lavish feast shared with loved ones",
    icon: "🍽️",
  },
  {
    time: "10:30 PM",
    title: "Celebration",
    description: "Dancing, music & joyful memories",
    icon: "✨",
  },
];

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-tl-reveal]",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );

      // Animate the line
      gsap.fromTo(
        ".timeline-line-inner",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.6,
          ease: "power2.out",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="py-28 px-6 relative"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.02) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p
            className="tracking-[0.5em] uppercase mb-4"
            style={{
              color: "rgba(201,168,76,0.6)",
              fontSize: "11px",
              fontFamily: "var(--font-cormorant)",
            }}
          >
            The Evening
          </p>
          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(24px, 5vw, 40px)",
              color: "rgba(255,255,255,0.9)",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            Order of Events
          </h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{ transform: "translateX(-50%)" }}
          >
            <div
              className="timeline-line-inner w-full h-full"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(201,168,76,0.4) 20%, rgba(201,168,76,0.4) 80%, transparent 100%)",
              }}
            />
          </div>

          <div className="space-y-14">
            {events.map((event, i) => (
              <div
                key={i}
                data-tl-reveal
                className="relative flex items-start gap-6 opacity-0"
                style={{
                  paddingLeft: "clamp(48px, 12vw, 0px)",
                }}
              >
                {/* Dot on line */}
                <div
                  className="absolute"
                  style={{
                    left: "calc(24px - 6px)",
                    top: "12px",
                    zIndex: 2,
                  }}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: "#C9A84C",
                      boxShadow: "0 0 8px rgba(201,168,76,0.5)",
                    }}
                  />
                </div>

                {/* Content — all right of center line on mobile, alternating on md */}
                <div
                  className="ml-10 flex-1"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(201,168,76,0.15)",
                    borderRadius: "4px",
                    padding: "clamp(16px, 4vw, 28px)",
                  }}
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <p
                        className="mb-1"
                        style={{
                          color: "rgba(201,168,76,0.7)",
                          fontSize: "11px",
                          letterSpacing: "0.25em",
                          textTransform: "uppercase",
                          fontFamily: "var(--font-cormorant)",
                        }}
                      >
                        {event.time}
                      </p>
                      <h3
                        style={{
                          fontFamily: "var(--font-playfair)",
                          fontSize: "clamp(17px, 3.5vw, 22px)",
                          color: "rgba(255,255,255,0.9)",
                          fontWeight: 400,
                        }}
                      >
                        {event.title}
                      </h3>
                    </div>
                    <span className="text-2xl opacity-60">{event.icon}</span>
                  </div>
                  <p
                    className="mt-2"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontStyle: "italic",
                      fontSize: "clamp(13px, 2.5vw, 16px)",
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
