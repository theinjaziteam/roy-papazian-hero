import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import Navbar from "./Navbar";
import HeroBadge from "./HeroBadge";
import BottomLeftCard from "./BottomLeftCard";
import BottomRightCorner from "./BottomRightCorner";

// ─── Shop walkthrough sequence ────────────────────────────────────────────────
// Photos shot in order — each crossfade feels like stepping further into the salon
const SHOTS = [
  { src: "/shots/s1.png",  label: "Welcome" },
  { src: "/shots/s2.png",  label: "" },
  { src: "/shots/s3.png",  label: "" },
  { src: "/shots/s4.png",  label: "Products" },
  { src: "/shots/s5.png",  label: "" },
  { src: "/shots/s6.png",  label: "New Wing" },
  { src: "/shots/s7.png",  label: "" },
  { src: "/shots/s8.png",  label: "" },
  { src: "/shots/s9.png",  label: "Colour Bar" },
];

// Sequence occupies first 85% of total scroll; last 15% reveals hero content
const SEQ_END = 0.85;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Float index 0 → (n-1) across the sequence portion of scroll
  const floatIdx = useTransform(
    scrollYProgress,
    [0, SEQ_END],
    [0, SHOTS.length - 1]
  );

  useMotionValueEvent(floatIdx, "change", (v) => {
    setActiveIdx(Math.min(Math.round(Math.max(v, 0)), SHOTS.length - 1));
  });

  // Hero content & cards reveal after sequence ends
  const contentOpacity = useTransform(scrollYProgress, [SEQ_END - 0.05, 1], [0, 1]);
  const contentY = useTransform(scrollYProgress, [SEQ_END - 0.05, 1], [28, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setHeroVisible(v > SEQ_END - 0.08);
  });

  // "Scroll to enter" prompt fades out early
  const promptOpacity = useTransform(scrollYProgress, [0, 0.08, 0.18], [1, 1, 0]);
  const progressWidth = useTransform(scrollYProgress, [0, SEQ_END], ["0%", "100%"]);

  // Subtle zoom — active image slowly scales up while displayed, resets when next comes in
  // (driven by CSS transition, not Framer Motion, for performance)

  return (
    // Tall container — 550vh gives ~60vh per photo (feels natural, not rushed)
    <div ref={containerRef} style={{ height: "550vh" }}>
      <div className="sticky top-0 h-[100dvh] p-3 sm:p-4 pb-0 flex flex-col">
        <section className="relative flex-1 flex flex-col overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3.5rem]">

          {/* ── Photo sequence ─────────────────────────────────────── */}
          {SHOTS.map((shot, i) => (
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.label || `Salon interior ${i + 1}`}
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{
                opacity: i === activeIdx ? 1 : 0,
                // Scale: each incoming image starts slightly zoomed in and eases back —
                // gives the "stepping forward" feeling
                transform: i === activeIdx ? "scale(1.0)" : "scale(1.06)",
                transition: "opacity 0.55s ease, transform 0.55s ease",
                zIndex: i === activeIdx ? 2 : 1,
              }}
              draggable={false}
            />
          ))}

          {/* Gradient — always on */}
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/30 via-transparent to-black/50 pointer-events-none" />

          {/* ── "Scroll to enter" prompt ───────────────────────────── */}
          <motion.div
            className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-14 gap-4 pointer-events-none"
            style={{ opacity: promptOpacity }}
          >
            <p className="text-white/70 text-[10px] uppercase tracking-[0.22em]">
              Scroll to explore
            </p>
            <div className="w-36 h-px bg-white/20 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-white/80 rounded-full"
                style={{ width: progressWidth }}
              />
            </div>
          </motion.div>

          {/* ── Shot counter (bottom-left, fades with sequence) ──────── */}
          <motion.div
            className="absolute bottom-6 left-6 z-20 pointer-events-none"
            style={{ opacity: useTransform(scrollYProgress, [0, SEQ_END - 0.1, SEQ_END], [1, 1, 0]) }}
          >
            <span className="text-[11px] text-white/50 font-mono tracking-widest">
              {String(activeIdx + 1).padStart(2, "0")} / {String(SHOTS.length).padStart(2, "0")}
            </span>
            {SHOTS[activeIdx]?.label && (
              <p
                className="text-[13px] text-white/80 mt-0.5"
                style={{ transition: "opacity 0.3s ease" }}
              >
                {SHOTS[activeIdx].label}
              </p>
            )}
          </motion.div>

          {/* ── Hero content — appears after sequence ─────────────── */}
          <motion.div
            className="relative z-30 flex flex-col flex-1 pointer-events-none"
            style={{
              opacity: contentOpacity,
              y: contentY,
              pointerEvents: heroVisible ? "auto" : "none",
            }}
          >
            <Navbar />

            <div className="flex-1 flex flex-col items-center justify-center px-5 sm:px-8 text-center -mt-12 sm:-mt-16">
              <HeroBadge />

              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="mt-3 text-[clamp(2.6rem,9vw,6.5rem)] font-normal tracking-[-0.02em] text-white leading-[1.04]"
              >
                Timeless Hair.
                <br />
                Elevated.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                className="mt-4 sm:mt-5 text-[clamp(0.8rem,1.8vw,1.05rem)] font-normal text-white/70 max-w-[22rem] sm:max-w-sm md:max-w-md leading-relaxed"
              >
                Custom colour, precision cuts &amp; spa treatments —
                <br className="hidden sm:block" />
                crafted for you in the heart of Beirut.
              </motion.p>
            </div>

            <div className="relative h-28 sm:h-32 md:h-36 lg:h-40 shrink-0">
              <BottomLeftCard />
              <BottomRightCorner />
            </div>
          </motion.div>

        </section>
      </div>
    </div>
  );
}
