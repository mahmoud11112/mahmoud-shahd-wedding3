"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { aspect: "4/3", label: "Our Story" },
  { aspect: "3/4", label: "Together" },
  { aspect: "1/1", label: "Love" },
  { aspect: "3/4", label: "Promise" },
  { aspect: "4/3", label: "Forever" },
  { aspect: "1/1", label: "Joy" },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-gallery-item]",
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.1,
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
      id="gallery"
      className="py-28 px-6"
      style={{ background: "#0d0d0d" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="tracking-[0.5em] uppercase mb-4"
            style={{
              color: "rgba(201,168,76,0.6)",
              fontSize: "11px",
              fontFamily: "var(--font-cormorant)",
            }}
          >
            Captured Moments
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
            Our Gallery
          </h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              data-gallery-item
              className="gallery-placeholder group relative overflow-hidden opacity-0 cursor-pointer"
              style={{
                aspectRatio: item.aspect,
                borderRadius: "4px",
                border: "1px solid rgba(201,168,76,0.1)",
              }}
            >
              {/* Subtle pattern */}
              <svg
                className="absolute inset-0 w-full h-full opacity-10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern
                    id={`grid-${i}`}
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="rgba(201,168,76,0.3)"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
              </svg>

              {/* Center ornament */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 transition-all duration-500 group-hover:opacity-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    border: "1px solid rgba(201,168,76,0.3)",
                  }}
                >
                  <span style={{ color: "rgba(201,168,76,0.5)", fontSize: "12px" }}>
                    ♥
                  </span>
                </div>
                <span
                  style={{
                    color: "rgba(201,168,76,0.4)",
                    fontSize: "10px",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-cormorant)",
                  }}
                >
                  {item.label}
                </span>
              </div>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
                style={{
                  background: "rgba(201,168,76,0.06)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-great-vibes)",
                    fontSize: "clamp(20px, 4vw, 32px)",
                    color: "rgba(201,168,76,0.6)",
                  }}
                >
                  M ♥ S
                </span>
              </div>
            </div>
          ))}
        </div>

        <p
          className="text-center mt-8"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontSize: "13px",
            color: "rgba(255,255,255,0.2)",
            letterSpacing: "0.1em",
          }}
        >
          Photos coming soon · September 3, 2027
        </p>
      </div>
    </section>
  );
}
