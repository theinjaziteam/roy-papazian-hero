import { useRef, useState } from "react";
import {
  motion, AnimatePresence,
  useScroll, useTransform, useMotionValueEvent,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";

const SCENES = [
  { src: "/shots/s1.png", num: "01", label: "The Entrance",      quote: ["Where every visit begins —", "and every detail", "is remembered."] },
  { src: "/shots/s2.png", num: "02", label: "The Studio",         quote: ["Designed for focus.", "Crafted for precision.", "Built for you."] },
  { src: "/shots/s3.png", num: "03", label: "Our Collection",     quote: ["Products we trust enough", "to put our name beside."] },
  { src: "/shots/s4.png", num: "04", label: "Top Rated",          quote: ["The choices our clients", "have made for years,", "and will again."] },
  { src: "/shots/s5.png", num: "05", label: "The New Wing",       quote: ["Expansion without", "compromise."] },
  { src: "/shots/s6.png", num: "06", label: "The Hair Department",quote: ["Where colour, cut,", "and character", "converge."] },
  { src: "/shots/s7.png", num: "07", label: "The Detail",         quote: ["The last centimetre", "separates a cut", "from a statement."] },
  { src: "/shots/s8.png", num: "08", label: "The Colour Bar",     quote: ["Here, your colour story", "reaches its close —", "and a new one begins."] },
];
const N = SCENES.length;

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [exit,  setExit]  = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fi = useTransform(scrollYProgress, [0.01, 0.98], [0, N + 0.8]);

  useMotionValueEvent(fi, "change", (v) => {
    setScene(Math.min(Math.floor(Math.max(0, v)), N - 1));
    setExit(v >= N - 0.08);
  });

  const navOp = useTransform(fi, [0, 0.5], [1, 0]);

  return (
    <div ref={ref} style={{ height: "920vh" }}>
      <div
        className="sticky top-0 overflow-hidden"
        style={{ height: "100dvh", width: "100%" }}
      >
        {/* ── Photos: pure crossfade, NO scale (preserves quality) ───── */}
        {SCENES.map((s, i) => (
          <div
            key={s.src}
            style={{
              position: "absolute", inset: 0,
              zIndex: i === scene ? 2 : 1,
              opacity: i === scene ? 1 : 0,
              transition: "opacity 1s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <img
              src={s.src}
              alt={s.label}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
              draggable={false}
            />
          </div>
        ))}

        {/* ── Dark overlay — enriches photo, no cream wash ───────────── */}
        <div
          style={{
            position: "absolute", inset: 0, zIndex: 3,
            pointerEvents: "none",
            background: "rgba(10,7,4,0.38)",
          }}
        />

        {/* ── Navbar ─────────────────────────────────────────────────── */}
        <motion.nav
          style={{ opacity: navOp }}
          className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 sm:px-12 py-7"
        >
          <span className="font-display" style={{ fontSize: "1.15rem", color: "#f0ece6", fontWeight: 400, letterSpacing: "0.04em" }}>
            ROY PAPAZIAN
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em]" style={{ color: "rgba(240,236,230,0.45)" }}>
            Achrafieh · Beirut
          </span>
        </motion.nav>

        {/* ── Text — top left ─────────────────────────────────────────── */}
        <div
          className="absolute z-10"
          style={{ top: "clamp(60px, 7vh, 90px)", left: "clamp(32px, 6vw, 80px)", maxWidth: "clamp(300px, 52vw, 680px)" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={scene}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              style={{ display: "flex", flexDirection: "column", gap: "18px" }}
            >
              {/* Number + label */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="font-mono text-[10px] tabular-nums" style={{ color: "rgba(240,236,230,0.45)", letterSpacing: "0.2em" }}>
                  {SCENES[scene].num}
                </span>
                <div style={{ width: "24px", height: "1px", background: "rgba(240,236,230,0.3)" }} />
                <span className="font-display" style={{ color: "rgba(240,236,230,0.55)", letterSpacing: "0.16em", fontSize: "0.75rem", textTransform: "uppercase" }}>
                  {SCENES[scene].label}
                </span>
              </div>

              {/* Quote lines — clip from below */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                {SCENES[scene].quote.map((line, li) => (
                  <div key={li} style={{ overflow: "hidden" }}>
                    <motion.span
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.7, delay: 0.08 + li * 0.09, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display block"
                      style={{
                        fontSize: "clamp(2.6rem, 4.8vw, 5rem)",
                        color: "#f0ece6",
                        fontWeight: 400,
                        lineHeight: 1.05,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                      }}
                    >
                      {line}
                    </motion.span>
                  </div>
                ))}
              </div>

              {/* Progress dots */}
              <div style={{ display: "flex", gap: "6px", alignItems: "center", marginTop: "4px" }}>
                {SCENES.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      height: "2px",
                      borderRadius: "1px",
                      width: i === scene ? "22px" : "5px",
                      background: i <= scene ? "rgba(240,236,230,0.6)" : "rgba(240,236,230,0.15)",
                      transition: "all 0.4s ease",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Center arc CTA ─────────────────────────────────────────── */}
        <motion.div
          style={{
            position: "absolute",
            left: "50%", top: "50%",
            translateX: "-50%", translateY: "-50%",
            zIndex: 10,
            opacity: useTransform(fi, [0, 0.15, N - 0.3, N - 0.05], [0, 1, 1, 0]),
          }}
        >
          <motion.a
            href="#reserve"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              background: "rgba(15,10,6,0.55)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(240,236,230,0.22)",
              borderRadius: "999px",
              padding: "12px 28px 12px 12px",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            {/* Circle icon */}
            <span style={{
              width: "38px", height: "38px", borderRadius: "50%",
              background: "rgba(240,236,230,0.92)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <ArrowUpRight style={{ width: "16px", height: "16px", color: "rgba(30,20,12,0.85)" }} />
            </span>
            <span
              className="font-display"
              style={{
                color: "#f0ece6",
                fontSize: "clamp(0.85rem, 1.1vw, 1rem)",
                fontWeight: 400,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              Reserve Your Visit
            </span>
          </motion.a>
        </motion.div>

        {/* ── Scroll nudge ────────────────────────────────────────────── */}
        <motion.div
          style={{ opacity: useTransform(fi, [0, 0.1, 0.9, 1.0], [1, 1, 1, 0]) }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "1px", height: "30px", background: "linear-gradient(to bottom, rgba(240,236,230,0.4), transparent)" }}
          />
        </motion.div>

        {/* ── Exit ────────────────────────────────────────────────────── */}
        <motion.div
          style={{ opacity: useTransform(fi, [N - 0.12, N + 0.4], [0, 1]) }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          <div className="absolute inset-0" style={{ background: "#f0ece6" }} />

          <div className="relative z-10 flex flex-col items-center gap-6" style={{ pointerEvents: exit ? "auto" : "none" }}>
            <div style={{ width: "36px", height: "1px", background: "rgba(60,35,20,0.22)" }} />

            <h2
              className="font-display"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)", color: "rgba(60,35,20,0.88)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "0.01em" }}
            >
              Ready to experience<br />this in person?
            </h2>

            <p style={{ fontSize: "13px", color: "rgba(60,35,20,0.4)", letterSpacing: "0.03em" }}>
              Beydoun Street, Al Saadeh Building — Achrafieh, Beirut
            </p>

            <motion.a
              href="#reserve"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                border: "1px solid rgba(60,35,20,0.28)",
                color: "rgba(60,35,20,0.82)",
                borderRadius: "999px",
                padding: "9px 22px 9px 10px",
                fontSize: "12px", letterSpacing: "0.08em",
                textDecoration: "none",
              }}
            >
              <span style={{
                width: "26px", height: "26px", borderRadius: "50%",
                background: "rgba(60,35,20,0.07)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <ArrowUpRight style={{ width: "13px", height: "13px" }} />
              </span>
              Reserve your visit
            </motion.a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
