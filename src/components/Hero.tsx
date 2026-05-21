import { useRef, useState } from "react";
import {
  motion, AnimatePresence,
  useScroll, useTransform, useMotionValueEvent,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";

type TextPos = "top-left" | "center" | "bottom-center" | "right" | "right-middle" | "left-middle";

interface Scene {
  src: string;
  num: string;
  label: string;
  quote: string[];
  textPos: TextPos;
}

const SCENES: Scene[] = [
  { src: "/exterior.jpg",    num: "00", label: "Achrafieh",        quote: ["Roy Papazian", "Hair & Spa."],                                                                textPos: "center"       },
  { src: "/shots/ext1.jpg",  num: "01", label: "The Address",      quote: ["Beydoun Street,", "Al Saadeh Building —", "find us here."],                                  textPos: "right"        },
  { src: "/shots/ext2.jpg",  num: "02", label: "The Approach",     quote: ["A place you return to.", "Not because you must —", "because you want to."],                   textPos: "bottom-center"},
  { src: "/shots/sv3.jpg",   num: "03", label: "The Frontage",     quote: ["Every neighbourhood", "has a landmark.", "This is ours."],                                    textPos: "left-middle"  },
  { src: "/shots/ext3.jpg",  num: "04", label: "The Block",        quote: ["Every neighbourhood", "has a landmark.", "This is ours."],                                    textPos: "right-middle" },
  { src: "/shots/ext4.jpg",  num: "05", label: "The Frontage",     quote: ["Where colour, cut,", "and character", "converge."],                                           textPos: "right-middle" },
  { src: "/shots/ext5.jpg",  num: "06", label: "The Colour Bar",   quote: ["Here, your colour story", "reaches its close —", "and a new one begins."],                    textPos: "top-left"     },
];
const N = SCENES.length;

function getTextContainerStyle(pos: TextPos): React.CSSProperties {
  const maxW = "clamp(300px, 48vw, 640px)";
  switch (pos) {
    case "center":
      return {
        position: "absolute", zIndex: 10,
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        maxWidth: maxW, textAlign: "center",
      };
    case "right":
      return {
        position: "absolute", zIndex: 10,
        top: "clamp(60px, 7vh, 90px)", right: "clamp(32px, 6vw, 80px)",
        maxWidth: maxW, textAlign: "right",
      };
    case "right-middle":
      return {
        position: "absolute", zIndex: 10,
        top: "50%", right: "clamp(32px, 6vw, 80px)",
        transform: "translateY(-50%)",
        maxWidth: maxW, textAlign: "right",
      };
    case "bottom-center":
      return {
        position: "absolute", zIndex: 10,
        bottom: "clamp(70px, 10vh, 120px)", left: "50%",
        transform: "translateX(-50%)",
        maxWidth: maxW, textAlign: "center",
      };
    case "left-middle":
      return {
        position: "absolute", zIndex: 10,
        top: "50%", left: "clamp(32px, 6vw, 80px)",
        transform: "translateY(-50%)",
        maxWidth: maxW,
      };
    default: // top-left
      return {
        position: "absolute", zIndex: 10,
        top: "clamp(60px, 7vh, 90px)", left: "clamp(32px, 6vw, 80px)",
        maxWidth: maxW,
      };
  }
}

function getLabelRowStyle(pos: TextPos): React.CSSProperties {
  const base: React.CSSProperties = { display: "flex", alignItems: "center", gap: "10px" };
  if (pos === "center" || pos === "bottom-center") return { ...base, justifyContent: "center" };
  if (pos === "right" || pos === "right-middle")   return { ...base, justifyContent: "flex-end" };
  return base;
}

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
  const currentPos = SCENES[scene].textPos;

  return (
    <div ref={ref} style={{ height: "805vh" }}>
      <div
        className="sticky top-0 overflow-hidden"
        style={{ height: "100dvh", width: "100%" }}
      >
        {/* ── Photos ──────────────────────────────────────────────────── */}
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

        {/* ── Dark overlay ────────────────────────────────────────────── */}
        <div
          style={{
            position: "absolute", inset: 0, zIndex: 3,
            pointerEvents: "none",
            background: "rgba(10,7,4,0.38)",
          }}
        />

        {/* ── Navbar ──────────────────────────────────────────────────── */}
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

        {/* ── Text block — position changes per scene ──────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            style={getTextContainerStyle(currentPos)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {/* Number + label row */}
              <div style={getLabelRowStyle(currentPos)}>
                <span className="font-mono text-[10px] tabular-nums" style={{ color: "rgba(240,236,230,0.45)", letterSpacing: "0.2em" }}>
                  {SCENES[scene].num}
                </span>
                <div style={{ width: "24px", height: "1px", background: "rgba(240,236,230,0.3)" }} />
                <span className="font-display" style={{ color: "rgba(240,236,230,0.55)", letterSpacing: "0.24em", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase" }}>
                  {SCENES[scene].label}
                </span>
              </div>

              {/* Quote lines */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
                {SCENES[scene].quote.map((line, li) => (
                  <div key={li} style={{ overflow: "hidden" }}>
                    <motion.span
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.7, delay: 0.08 + li * 0.09, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display block"
                      style={{
                        fontSize: "clamp(3.6rem, 6.5vw, 7.5rem)",
                        color: "#f0ece6",
                        fontWeight: 800,
                        lineHeight: 0.88,
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                      }}
                    >
                      {line}
                    </motion.span>
                  </div>
                ))}
              </div>

              {/* Progress dots */}
              <div style={{
                display: "flex", gap: "6px", alignItems: "center", marginTop: "4px",
                justifyContent: (currentPos === "center" || currentPos === "bottom-center") ? "center"
                  : (currentPos === "right" || currentPos === "right-middle") ? "flex-end"
                  : "flex-start",
              }}>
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
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Scroll indicator ────────────────────────────────────────── */}
        <motion.div
          style={{ opacity: useTransform(fi, [0, 0.12, N - 0.5, N - 0.1], [0, 1, 1, 0]) }}
          className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 pointer-events-none flex flex-col items-center gap-2"
        >
          <span
            className="font-display"
            style={{ color: "rgba(240,236,230,0.45)", fontSize: "0.65rem", letterSpacing: "0.28em", textTransform: "uppercase" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ scaleY: [1, 0, 1], originY: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "1px", height: "36px", background: "linear-gradient(to bottom, rgba(240,236,230,0.5), transparent)", transformOrigin: "top" }}
          />
        </motion.div>

        {/* ── Exit ────────────────────────────────────────────────────── */}
        <motion.div
          style={{ opacity: useTransform(fi, [N - 0.12, N + 0.4], [0, 1]) }}
          className="absolute inset-0 z-20 pointer-events-none"
        >
          <div className="absolute inset-0" style={{ background: "#f0ece6" }} />

          <div
            className="relative z-10 h-full flex flex-col justify-between"
            style={{
              padding: "clamp(32px, 5vw, 64px)",
              pointerEvents: exit ? "auto" : "none",
            }}
          >
            {/* Top row — wordmark */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span
                className="font-display"
                style={{ fontSize: "1rem", color: "rgba(60,35,20,0.35)", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
              >
                Roy Papazian
              </span>
              <span
                style={{ fontSize: "10px", color: "rgba(60,35,20,0.3)", letterSpacing: "0.22em", textTransform: "uppercase" }}
              >
                Achrafieh · Beirut
              </span>
            </div>

            {/* Centre — giant headline */}
            <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(4.5rem, 11vw, 12rem)",
                  color: "rgba(60,35,20,0.88)",
                  fontWeight: 800,
                  lineHeight: 0.86,
                  letterSpacing: "0.01em",
                  textTransform: "uppercase",
                  maxWidth: "16ch",
                }}
              >
                Ready to<br />experience<br />this in<br />person?
              </h2>
            </div>

            {/* Bottom row — address + CTA */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div>
                <p
                  className="font-display"
                  style={{ fontSize: "clamp(0.75rem, 1.2vw, 1rem)", color: "rgba(60,35,20,0.45)", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600, lineHeight: 1.5 }}
                >
                  Beydoun Street<br />Al Saadeh Building<br />Achrafieh, Beirut
                </p>
              </div>

              <motion.a
                href="#reserve"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  border: "1px solid rgba(60,35,20,0.3)",
                  color: "rgba(60,35,20,0.85)",
                  borderRadius: "999px",
                  padding: "12px 28px 12px 12px",
                  fontSize: "11px", letterSpacing: "0.12em",
                  textDecoration: "none", textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                <span style={{
                  width: "32px", height: "32px", borderRadius: "50%",
                  background: "rgba(60,35,20,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <ArrowUpRight style={{ width: "15px", height: "15px" }} />
                </span>
                Reserve your visit
              </motion.a>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
