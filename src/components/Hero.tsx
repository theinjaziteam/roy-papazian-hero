import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { ArrowUpRight } from "lucide-react";

// ─── Scene data ───────────────────────────────────────────────────────────────
const SCENES = [
  {
    src: "/shots/s1.png",
    num: "01",
    label: "The Entrance",
    quote: ["Where every visit begins —", "and every detail", "is remembered."],
  },
  {
    src: "/shots/s2.png",
    num: "02",
    label: "The Studio",
    quote: ["Designed for focus.", "Crafted for precision.", "Built for you."],
  },
  {
    src: "/shots/s3.png",
    num: "03",
    label: "Our Collection",
    quote: ["Products we trust enough", "to put our name beside."],
  },
  {
    src: "/shots/s4.png",
    num: "04",
    label: "Top Rated",
    quote: ["The choices our clients", "have made for years,", "and will again."],
  },
  {
    src: "/shots/s5.png",
    num: "05",
    label: "The New Wing",
    quote: ["Expansion without", "compromise."],
  },
  {
    src: "/shots/s6.png",
    num: "06",
    label: "The Hair Department",
    quote: ["Where colour, cut,", "and character", "converge."],
  },
  {
    src: "/shots/s7.png",
    num: "07",
    label: "The Detail",
    quote: ["The last centimetre", "is what separates a cut", "from a statement."],
  },
  {
    src: "/shots/s8.png",
    num: "08",
    label: "The Colour Bar",
    quote: ["Here, your colour story", "reaches its conclusion —", "and a new one begins."],
  },
];

const N = SCENES.length;

export default function Hero() {
  const ref    = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [prog,  setProg]  = useState(0);   // 0-1 within current scene
  const [exit,  setExit]  = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // floatIdx: 0 → N + 0.8
  const fi = useTransform(scrollYProgress, [0.01, 0.98], [0, N + 0.8]);

  useMotionValueEvent(fi, "change", (v) => {
    const clamped = Math.max(0, v);
    const idx     = Math.min(Math.floor(clamped), N - 1);
    setScene(idx);
    setProg(clamped - Math.floor(clamped));
    setExit(clamped >= N - 0.05);
  });

  // Navbar fades out after first scene
  const navOp = useTransform(fi, [0, 0.5], [1, 0]);

  return (
    /* 920vh: ~115vh per scene — slow, deliberate pace */
    <div ref={ref} style={{ height: "920vh" }}>
      <div
        className="sticky top-0 overflow-hidden"
        style={{ height: "100dvh", width: "100%", background: "#f0ece6" }}
      >

        {/* ── Photos: fill 100%, subtle zoom, CSS crossfade ──────────── */}
        {SCENES.map((s, i) => (
          <div
            key={s.src}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: i === scene ? 2 : 1,
              opacity: i === scene ? 1 : 0,
              // Very subtle zoom: 1.0 at start of scene, 1.06 at end
              transform: `scale(${i === scene ? 1 + prog * 0.06 : 1.0})`,
              transformOrigin: "center center",
              // Crossfade: transition only the opacity, not the scale
              transition: "opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
              willChange: "opacity",
            }}
          >
            <img
              src={s.src}
              alt={s.label}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
              draggable={false}
            />
          </div>
        ))}

        {/* ── Right-side gradient: photo → cream ─────────────────────── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background: "linear-gradient(to right, transparent 42%, rgba(240,236,230,0.92) 68%, #f0ece6 88%)",
          }}
        />

        {/* ── Also: subtle dark gradient at top for nav readability ───── */}
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0,
            height: "180px",
            zIndex: 4,
            pointerEvents: "none",
            background: "linear-gradient(to bottom, rgba(240,236,230,0.5), transparent)",
          }}
        />

        {/* ── Navbar ─────────────────────────────────────────────────── */}
        <motion.nav
          style={{ opacity: navOp }}
          className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-7 sm:px-10 py-6"
        >
          <span
            className="font-display italic"
            style={{ fontSize: "1.15rem", color: "rgba(60,35,20,0.85)", fontWeight: 300 }}
          >
            Roy Papazian
          </span>
          <span
            className="text-[11px] uppercase tracking-[0.2em]"
            style={{ color: "rgba(60,35,20,0.45)" }}
          >
            Achrafieh · Beirut
          </span>
        </motion.nav>

        {/* ── Right text panel ───────────────────────────────────────── */}
        <div
          className="absolute top-0 right-0 bottom-0 z-10 flex flex-col justify-center"
          style={{ width: "clamp(280px, 34%, 520px)", paddingRight: "clamp(2rem, 5vw, 5rem)", paddingLeft: "1rem" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={scene}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col gap-5"
            >
              {/* Number + label */}
              <div className="flex items-center gap-3">
                <span
                  className="font-mono text-[10px] tabular-nums tracking-widest"
                  style={{ color: "rgba(60,35,20,0.3)" }}
                >
                  {SCENES[scene].num}
                </span>
                <div style={{ width: "28px", height: "1px", background: "rgba(60,35,20,0.2)" }} />
                <span
                  className="text-[10px] uppercase tracking-[0.18em]"
                  style={{ color: "rgba(60,35,20,0.4)" }}
                >
                  {SCENES[scene].label}
                </span>
              </div>

              {/* Quote — lines stagger in */}
              <div className="flex flex-col gap-1 overflow-hidden">
                {SCENES[scene].quote.map((line, li) => (
                  <motion.span
                    key={li}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.65, delay: 0.1 + li * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display italic block leading-[1.15]"
                    style={{
                      fontSize: "clamp(1.5rem, 2.4vw, 2.2rem)",
                      color: "rgba(60,35,20,0.9)",
                      fontWeight: 300,
                    }}
                  >
                    {line}
                  </motion.span>
                ))}
              </div>

              {/* Progress dots */}
              <div className="flex items-center gap-1.5 mt-2">
                {SCENES.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i === scene ? "20px" : "4px",
                      height: "2px",
                      borderRadius: "1px",
                      background: i === scene
                        ? "rgba(60,35,20,0.55)"
                        : i < scene
                          ? "rgba(60,35,20,0.25)"
                          : "rgba(60,35,20,0.1)",
                      transition: "all 0.4s ease",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Scroll nudge (bottom-center, first scene only) ──────────── */}
        <motion.div
          style={{ opacity: useTransform(fi, [0, 0.15, 0.8, 1.0], [1, 1, 1, 0]) }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "1px", height: "32px", background: "linear-gradient(to bottom, rgba(60,35,20,0.4), transparent)" }}
          />
        </motion.div>

        {/* ── Exit overlay ────────────────────────────────────────────── */}
        <motion.div
          style={{ opacity: useTransform(fi, [N - 0.15, N + 0.4], [0, 1]) }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "#f0ece6" }}
          />

          <div className="relative z-10 flex flex-col items-center gap-7">
            <div style={{ width: "40px", height: "1px", background: "rgba(60,35,20,0.25)" }} />

            <h2
              className="font-display italic leading-[1.08]"
              style={{
                fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)",
                color: "rgba(60,35,20,0.9)",
                fontWeight: 300,
              }}
            >
              Ready to experience<br />this in person?
            </h2>

            <p
              className="text-[13px] tracking-wide"
              style={{ color: "rgba(60,35,20,0.4)" }}
            >
              Beydoun Street, Al Saadeh Building — Achrafieh, Beirut
            </p>

            <motion.a
              href="#reserve"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                pointerEvents: exit ? "auto" : "none",
                display: "flex", alignItems: "center", gap: "10px",
                border: "1px solid rgba(60,35,20,0.28)",
                color: "rgba(60,35,20,0.85)",
                borderRadius: "999px",
                paddingLeft: "10px", paddingRight: "22px",
                paddingTop: "9px", paddingBottom: "9px",
                fontSize: "12px", letterSpacing: "0.08em",
                textDecoration: "none",
              }}
            >
              <span
                style={{
                  width: "26px", height: "26px", borderRadius: "50%",
                  background: "rgba(60,35,20,0.07)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ArrowUpRight style={{ width: "14px", height: "14px" }} />
              </span>
              Reserve your visit
            </motion.a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
