"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MusicButton() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Appear after a short delay
    const t = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => {
        // Browser may block; user needs to interact first — already clicking so this shouldn't happen
      });
      setPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={toggle}
            aria-label={playing ? "Pause music" : "Play music"}
            className="fixed bottom-8 right-6 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full text-xs tracking-widest uppercase transition-all duration-300"
            style={{
              background: playing
                ? "rgba(201,168,76,0.15)"
                : "rgba(10,10,10,0.9)",
              border: "1px solid rgba(201,168,76,0.5)",
              color: "rgba(201,168,76,0.9)",
              backdropFilter: "blur(12px)",
              fontFamily: "var(--font-cormorant)",
              letterSpacing: "0.2em",
              fontSize: "10px",
              boxShadow: playing
                ? "0 0 20px rgba(201,168,76,0.2)"
                : "0 4px 20px rgba(0,0,0,0.5)",
            }}
          >
            {/* Animated bars when playing */}
            {playing ? (
              <span className="flex items-end gap-0.5 h-3.5">
                {[1, 2, 3].map((i) => (
                  <motion.span
                    key={i}
                    className="block w-0.5 rounded-sm"
                    style={{ background: "rgba(201,168,76,0.8)" }}
                    animate={{ height: ["4px", "14px", "4px"] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </span>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2 1l9 5-9 5V1z" />
              </svg>
            )}
            <span>{playing ? "Playing" : "Play Music"}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
