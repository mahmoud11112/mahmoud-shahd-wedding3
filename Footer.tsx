"use client";

export default function Footer() {
  return (
    <footer
      className="py-20 px-6 text-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0d0d0d 0%, #0A0A0A 100%)",
        borderTop: "1px solid rgba(201,168,76,0.1)",
      }}
    >
      {/* Top ornament */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <div
          className="h-px flex-1"
          style={{
            maxWidth: "120px",
            background:
              "linear-gradient(to right, transparent, rgba(201,168,76,0.3))",
          }}
        />
        <span style={{ color: "rgba(201,168,76,0.5)", fontSize: "14px" }}>✦</span>
        <div
          className="h-px flex-1"
          style={{
            maxWidth: "120px",
            background:
              "linear-gradient(to left, transparent, rgba(201,168,76,0.3))",
          }}
        />
      </div>

      {/* Quran verse */}
      <p
        className="mb-1"
        style={{
          fontFamily: "var(--font-playfair)",
          fontStyle: "italic",
          fontSize: "clamp(15px, 3.5vw, 20px)",
          color: "rgba(255,255,255,0.55)",
          letterSpacing: "0.03em",
        }}
      >
        "And We Created You In Pairs"
      </p>
      <p
        className="mb-10"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "12px",
          color: "rgba(201,168,76,0.4)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        Quran 78:8
      </p>

      {/* Names */}
      <p
        style={{
          fontFamily: "var(--font-great-vibes)",
          fontSize: "clamp(32px, 8vw, 56px)",
          color: "rgba(255,255,255,0.9)",
          lineHeight: 1.2,
        }}
      >
        Mahmoud ♥ Shahd
      </p>

      {/* Date */}
      <p
        className="mt-3"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "12px",
          color: "rgba(201,168,76,0.35)",
          letterSpacing: "0.35em",
          textTransform: "uppercase",
        }}
      >
        September 3, 2027 · Alexandria, Egypt
      </p>

      {/* Bottom line */}
      <div className="flex items-center justify-center gap-4 mt-12">
        <div
          className="h-px flex-1"
          style={{
            maxWidth: "80px",
            background:
              "linear-gradient(to right, transparent, rgba(201,168,76,0.15))",
          }}
        />
        <span style={{ color: "rgba(201,168,76,0.2)", fontSize: "10px" }}>✦</span>
        <div
          className="h-px flex-1"
          style={{
            maxWidth: "80px",
            background:
              "linear-gradient(to left, transparent, rgba(201,168,76,0.15))",
          }}
        />
      </div>
    </footer>
  );
}
