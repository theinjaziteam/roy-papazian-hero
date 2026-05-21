import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";

const SCENES = [
  { src: "/shots/s1.png", title: "Welcome to\nRoy Papazian", sub: "Achrafieh's finest hair atelier.", type: "normal"  },
  { src: "/shots/s2.png", title: "Our Studio",               sub: null,                               type: "propel"  },
  { src: "/shots/s3.png", title: "Our Collection",           sub: "Curated for the discerning.",      type: "propel"  },
  { src: "/shots/s4.png", title: "Top Rated",                sub: "The choices you return for.",      type: "turn"    },
  { src: "/shots/s5.png", title: "The New Wing",             sub: null,                               type: "normal"  },
  { src: "/shots/s6.png", title: "The Hair\nDepartment",     sub: "Preparing you for what's next.",   type: "normal"  },
  { src: "/shots/s7.png", title: "The Detail",               sub: "Every cut, intentional.",          type: "normal"  },
  { src: "/shots/s8.png", title: "The Colour Bar",           sub: "Our journey comes to a close.",    type: "exit"    },
] as const;

type Scene = typeof SCENES[number];
const N = SCENES.length;

// ─── One component per photo — keeps hooks at component level ─────────────────
function PhotoLayer({ scene, i, fi }: { scene: Scene; i: number; fi: MotionValue<number> }) {
  const maxScale = scene.type === "propel" ? 2.2 : 1.14;
  const scale    = useTransform(fi, [i, i + 0.99], [1.0, maxScale]);
  const opacity  = useTransform(fi, [i - 0.28, i - 0.01, i + 0.82, i + 1.08], [0, 1, 1, 0]);
  const rotateY  = scene.type === "turn"
    ? useTransform(fi, [i - 0.4, i, i + 0.12], [-14, -3, 0])
    : useTransform(fi, [0], [0]);

  return (
    <motion.div
      className="absolute inset-0"
      style={{ scale, opacity, rotateY, transformPerspective: 1100, zIndex: i + 2 }}
    >
      <img src={scene.src} alt={scene.title.replace("\n", " ")}
        className="w-full h-full object-cover object-center" draggable={false} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/65" />
    </motion.div>
  );
}

// ─── Title overlay per scene ──────────────────────────────────────────────────
function TitleLayer({ scene, i, fi }: { scene: Scene; i: number; fi: MotionValue<number> }) {
  const hold    = scene.type === "propel" ? 0.38 : 0.68;
  const opacity = useTransform(fi, [i, i + 0.1, i + hold, i + hold + 0.14], [0, 1, 1, 0]);
  const y       = useTransform(fi, [i, i + 0.12], [32, 0]);
  const subOp   = useTransform(fi, [i + 0.12, i + 0.26, i + hold, i + hold + 0.12], [0, 1, 1, 0]);
  const subY    = useTransform(fi, [i + 0.12, i + 0.26], [16, 0]);
  const lines   = scene.title.split("\n");

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      style={{ opacity, zIndex: N + 10 + i }}
    >
      <motion.div style={{ y }}>
        {lines.map((line, li) => (
          <div
            key={li}
            className="font-display italic block leading-[0.96]"
            style={{
              fontSize: lines.length > 1 && li === 0
                ? "clamp(2.2rem,6vw,5rem)"
                : "clamp(3rem,8.5vw,7.5rem)",
              color: "#f0ece6",
              fontWeight: 300,
            }}
          >
            {line}
          </div>
        ))}
      </motion.div>

      {scene.sub && (
        <motion.p
          className="mt-4 text-[11px] sm:text-[13px] uppercase tracking-[0.22em]"
          style={{ y: subY, opacity: subOp, color: "rgba(201,169,110,0.8)" }}
        >
          {scene.sub}
        </motion.p>
      )}
    </motion.div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [fv, setFv] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fi = useTransform(scrollYProgress, [0.01, 0.98], [0, N + 0.8]);
  useMotionValueEvent(fi, "change", (v) => setFv(Math.max(0, v)));

  const navOp  = useTransform(fi, [0, 0.3], [1, 0]);
  const exitOp = useTransform(fi, [N - 0.2, N + 0.35], [0, 1]);
  const countOp = useTransform(fi, [0, 0.2, N - 0.4, N], [0, 1, 1, 0]);
  const scrollOp = useTransform(fi, [0, 0.1, 0.55, 0.7], [1, 1, 1, 0]);

  return (
    <div ref={ref} style={{ height: "950vh" }}>
      <div className="sticky top-0 h-[100dvh] overflow-hidden" style={{ background: "#0c0905" }}>

        {/* Photos */}
        {SCENES.map((s, i) => <PhotoLayer key={s.src} scene={s} i={i} fi={fi} />)}

        {/* Titles */}
        {SCENES.map((s, i) => <TitleLayer key={`t${i}`} scene={s} i={i} fi={fi} />)}

        {/* Navbar */}
        <motion.nav
          style={{ opacity: navOp }}
          className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 py-5 pointer-events-none"
        >
          <span className="font-display italic" style={{ fontSize: "1.2rem", color: "#f0ece6", fontWeight: 300 }}>
            Roy Papazian
          </span>
          <span className="text-[11px] uppercase tracking-[0.22em]" style={{ color: "rgba(201,169,110,0.6)" }}>
            Achrafieh · Beirut
          </span>
        </motion.nav>

        {/* Scene counter */}
        <motion.div
          style={{ opacity: countOp }}
          className="absolute bottom-7 right-7 z-50 pointer-events-none"
        >
          <span className="text-[10px] font-mono tabular-nums" style={{ color: "rgba(201,169,110,0.55)" }}>
            {String(Math.min(Math.floor(fv) + 1, N)).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
        </motion.div>

        {/* Scroll nudge */}
        <motion.div
          style={{ opacity: scrollOp }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-[9px] uppercase tracking-[0.25em]" style={{ color: "rgba(240,236,230,0.35)" }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-5"
            style={{ background: "linear-gradient(to bottom, rgba(201,169,110,0.6), transparent)" }}
          />
        </motion.div>

        {/* Exit overlay */}
        <motion.div
          style={{ opacity: exitOp }}
          className="absolute inset-0 z-[60] flex flex-col items-center justify-center text-center px-6"
          aria-hidden={fv < N - 0.3 ? true : undefined}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: "rgba(12,9,5,0.9)" }} />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="w-10 h-px" style={{ background: "rgba(201,169,110,0.4)" }} />

            <h2
              className="font-display italic leading-[1.05]"
              style={{ fontSize: "clamp(2.4rem,6vw,5rem)", color: "#f0ece6", fontWeight: 300 }}
            >
              Ready to experience<br />this in person?
            </h2>

            <p className="text-[13px] tracking-wide" style={{ color: "rgba(240,236,230,0.4)" }}>
              Beydoun Street, Al Saadeh Building — Achrafieh, Beirut
            </p>

            <motion.a
              href="#reserve"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 text-[12px] rounded-full pl-3 pr-6 py-3 mt-1 tracking-wider transition-colors"
              style={{
                border: "1px solid rgba(201,169,110,0.4)",
                color: "#c9a96e",
                background: "rgba(201,169,110,0.07)",
              }}
            >
              <div className="p-1.5 rounded-full" style={{ background: "rgba(201,169,110,0.12)" }}>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
              Reserve your visit
            </motion.a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
