import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import Navbar from "./Navbar";
import HeroBadge from "./HeroBadge";
import BottomLeftCard from "./BottomLeftCard";
import BottomRightCorner from "./BottomRightCorner";

// ─── Scene definitions ────────────────────────────────────────────────────────
const SCENES = [
  {
    src: "/shots/s1.png",
    num: "01",
    title: ["The", "Entrance"],
    sub: null,
  },
  {
    src: "/shots/s2.png",
    num: "02",
    title: ["The", "Studio"],
    sub: null,
  },
  {
    src: "/shots/s3.png",
    num: "03",
    title: ["Precision", "Work"],
    sub: "Every cut, intentional",
  },
  {
    src: "/shots/s4.png",
    num: "04",
    title: ["Our", "Collection"],
    sub: null,
  },
  {
    src: "/shots/s5.png",
    num: "05",
    title: ["Curated", "Products"],
    sub: null,
  },
  {
    src: "/shots/s6.png",
    num: "06",
    title: ["The New", "Wing"],
    sub: null,
  },
  {
    src: "/shots/s7.png",
    num: "07",
    title: ["The", "Floor"],
    sub: null,
  },
  {
    src: "/shots/s8.png",
    num: "08",
    title: ["The", "Detail"],
    sub: "Craftsmanship you can feel",
  },
  {
    src: "/shots/s9.png",
    num: "09",
    title: ["Colour", "Bar"],
    sub: "Where transformation begins",
  },
];

const N = SCENES.length;
// 85% of total scroll is the walkthrough, last 15% reveals main hero copy
const SEQ_END = 0.84;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [heroPhase, setHeroPhase] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Float index: 0 → N-1 across the sequence
  const floatIdx = useTransform(scrollYProgress, [0, SEQ_END], [0, N - 1]);
  useMotionValueEvent(floatIdx, "change", (v) =>
    setIdx(Math.min(Math.round(Math.max(v, 0)), N - 1))
  );

  // Hero copy phase
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setHeroPhase(v > SEQ_END - 0.04)
  );

  // Main hero content fade-in (title + subtext + cards)
  const heroOpacity = useTransform(scrollYProgress, [SEQ_END - 0.04, SEQ_END + 0.1], [0, 1]);
  const heroY = useTransform(scrollYProgress, [SEQ_END - 0.04, SEQ_END + 0.1], [32, 0]);

  // Scene title fades out as we enter hero phase
  const sceneOpacity = useTransform(scrollYProgress, [SEQ_END - 0.08, SEQ_END], [1, 0]);

  // Vertical progress bar on the right
  const barHeight = useTransform(scrollYProgress, [0, SEQ_END], ["0%", "100%"]);

  return (
    // 550vh — ~60vh per scene feels deliberate, not rushed
    <div ref={containerRef} style={{ height: "550vh" }}>
      <div className="sticky top-0 h-[100dvh] p-3 sm:p-4 pb-0 flex flex-col">
        <section className="relative flex-1 flex flex-col overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3.5rem]">

          {/* ── Photos (stacked, CSS-crossfaded) ───────────────────── */}
          {SCENES.map((scene, i) => (
            <img
              key={scene.src}
              src={scene.src}
              alt={scene.title.join(" ")}
              className="absolute inset-0 w-full h-full object-cover object-center select-none"
              style={{
                // Inactive: zoomed in slightly — zooms back to 1 when you "arrive"
                opacity: i === idx ? 1 : 0,
                transform: i === idx ? "scale(1.0)" : "scale(1.06)",
                transition: "opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                zIndex: i === idx ? 2 : 1,
              }}
              draggable={false}
            />
          ))}

          {/* Gradient: strong at bottom for title legibility */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-black/25 via-transparent via-40% to-black/75" />

          {/* ── Scene title (AnimatePresence crossfade per scene) ────── */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 z-20 px-7 sm:px-10 pb-8 sm:pb-10 pointer-events-none"
            style={{ opacity: sceneOpacity }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={idx}>
                {/* Scene number */}
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-[11px] text-white/50 uppercase tracking-[0.28em] font-mono mb-3"
                >
                  {SCENES[idx].num} — {N.toString().padStart(2, "0")}
                </motion.p>

                {/* Main title — each line clips from below */}
                <div className="overflow-hidden">
                  {SCENES[idx].title.map((line, li) => (
                    <div key={line + li} className="overflow-hidden">
                      <motion.h2
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "-30%", opacity: 0 }}
                        transition={{
                          duration: 0.52,
                          delay: li * 0.06,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="block text-[clamp(2.8rem,7.5vw,5.8rem)] font-normal tracking-[-0.02em] text-white leading-[0.96]"
                      >
                        {line}
                      </motion.h2>
                    </div>
                  ))}
                </div>

                {/* Subtitle */}
                {SCENES[idx].sub && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
                    className="mt-3 text-[13px] sm:text-[14px] text-white/55 tracking-wide"
                  >
                    {SCENES[idx].sub}
                  </motion.p>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* ── Vertical progress bar (right edge) ─────────────────── */}
          <div className="absolute right-4 top-1/4 bottom-1/4 z-20 w-px bg-white/15 pointer-events-none">
            <motion.div
              className="w-full bg-white/60 rounded-full origin-top"
              style={{ height: barHeight }}
            />
          </div>

          {/* ── Main hero content (Navbar + headline + cards) ─────── */}
          <motion.div
            className="relative z-30 flex flex-col flex-1"
            style={{
              opacity: heroOpacity,
              y: heroY,
              pointerEvents: heroPhase ? "auto" : "none",
            }}
          >
            <Navbar />

            <div className="flex-1 flex flex-col items-center justify-center px-5 sm:px-8 text-center -mt-12 sm:-mt-16">
              <HeroBadge />

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="mt-3 text-[clamp(2.6rem,9vw,6.5rem)] font-normal tracking-[-0.02em] text-white leading-[1.04]"
              >
                Timeless Hair.
                <br />
                Elevated.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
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
