import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const SCENES = [
  { src: "/shots/s1.png", num: "01", title: "The Entrance" },
  { src: "/shots/s2.png", num: "02", title: "The Studio" },
  { src: "/shots/s3.png", num: "03", title: "Our Collection" },
  { src: "/shots/s4.png", num: "04", title: "Curated Products" },
  { src: "/shots/s5.png", num: "05", title: "The New Wing" },
  { src: "/shots/s6.png", num: "06", title: "The Floor" },
  { src: "/shots/s7.png", num: "07", title: "The Detail" },
  { src: "/shots/s8.png", num: "08", title: "Colour Bar" },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [xEnd, setXEnd] = useState(-3400);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      if (!stripRef.current) return;
      const stripW = stripRef.current.scrollWidth;
      const vpW = window.innerWidth;
      setXEnd(-(stripW - vpW + 40));
    };
    requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = useTransform(scrollYProgress, [0.04, 0.94], [40, xEnd]);

  return (
    <div ref={containerRef} style={{ height: "580vh" }}>
      <div className="sticky top-0 h-[100dvh] overflow-hidden flex flex-col" style={{ background: "#0c0905" }}>

        {/* ── Navbar ─────────────────────────────────────────────── */}
        <nav className="flex items-center justify-between px-6 sm:px-10 py-5 shrink-0 z-10">
          <span className="text-[11px] uppercase tracking-[0.22em]" style={{ color: "rgba(240,236,230,0.35)" }}>
            Achrafieh · Beirut
          </span>
          <ul className="hidden md:flex items-center gap-8 text-[12px]" style={{ color: "rgba(240,236,230,0.55)" }}>
            {["Services", "Colour", "Spa", "Gallery"].map((item) => (
              <li key={item} className="cursor-pointer transition-colors hover:text-[#f0ece6] tracking-wide">
                {item}
              </li>
            ))}
          </ul>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 text-[11px] rounded-full pl-2 pr-4 py-2 tracking-wide"
            style={{
              background: "rgba(201,169,110,0.12)",
              border: "1px solid rgba(201,169,110,0.35)",
              color: "#c9a96e",
            }}
          >
            <div className="p-1 rounded-full" style={{ background: "rgba(201,169,110,0.2)" }}>
              <ArrowUpRight className="w-3 h-3" />
            </div>
            Reserve
          </motion.button>
        </nav>

        {/* ── Headline ───────────────────────────────────────────── */}
        <div className="px-6 sm:px-10 pb-5 sm:pb-8 shrink-0">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display leading-[0.92] tracking-[-0.01em]"
              style={{
                fontSize: "clamp(3rem,7.5vw,6.5rem)",
                color: "#f0ece6",
                fontWeight: 300,
              }}
            >
              Roy Papazian
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display italic leading-[0.92] tracking-[-0.01em]"
              style={{
                fontSize: "clamp(3rem,7.5vw,6.5rem)",
                color: "rgba(201,169,110,0.65)",
                fontWeight: 300,
              }}
            >
              Hair & Spa.
            </motion.p>
          </div>
        </div>

        {/* ── Horizontal photo strip ─────────────────────────────── */}
        <div className="flex-1 overflow-hidden relative min-h-0">
          <motion.div
            ref={stripRef}
            className="absolute inset-0 flex items-start gap-3 sm:gap-4 pt-1"
            style={{ x }}
          >
            {SCENES.map((scene) => (
              <div
                key={scene.src}
                className="shrink-0 flex flex-col gap-3 w-[76vw] sm:w-[42vw] md:w-[36vw]"
              >
                {/* Photo */}
                <div
                  className="w-full rounded-xl sm:rounded-2xl overflow-hidden"
                  style={{
                    height: "calc(100dvh - 270px)",
                    background: "rgba(240,236,230,0.04)",
                  }}
                >
                  <img
                    src={scene.src}
                    alt={scene.title}
                    className="w-full h-full object-cover object-center"
                    draggable={false}
                  />
                </div>

                {/* Label */}
                <div className="flex items-center gap-3 px-0.5">
                  <span
                    className="text-[10px] font-mono tabular-nums tracking-widest"
                    style={{ color: "#c9a96e" }}
                  >
                    {scene.num}
                  </span>
                  <span
                    className="w-px h-3"
                    style={{ background: "rgba(240,236,230,0.15)" }}
                  />
                  <span
                    className="text-[14px] sm:text-[15px] tracking-tight"
                    style={{ color: "rgba(240,236,230,0.75)" }}
                  >
                    {scene.title}
                  </span>
                </div>
              </div>
            ))}

            {/* End CTA card */}
            <div
              className="shrink-0 w-[76vw] sm:w-[42vw] md:w-[36vw] flex flex-col justify-center items-start gap-6 px-6 rounded-xl sm:rounded-2xl"
              style={{
                height: "calc(100dvh - 270px)",
                border: "1px solid rgba(201,169,110,0.18)",
              }}
            >
              <p
                className="font-display italic leading-[1.05]"
                style={{
                  fontSize: "clamp(1.6rem,3.5vw,2.8rem)",
                  color: "#f0ece6",
                  fontWeight: 300,
                }}
              >
                Ready to experience it<br />in person?
              </p>
              <p
                className="text-[13px] leading-relaxed max-w-[260px]"
                style={{ color: "rgba(240,236,230,0.45)" }}
              >
                Beydoun Street, Al Saadeh Building —
                facing ABC Aishti, Achrafieh.
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 text-[12px] rounded-full pl-2.5 pr-5 py-2.5 tracking-wide transition-all"
                style={{
                  background: "rgba(201,169,110,0.1)",
                  border: "1px solid rgba(201,169,110,0.4)",
                  color: "#c9a96e",
                }}
              >
                <div className="p-1 rounded-full" style={{ background: "rgba(201,169,110,0.15)" }}>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
                Book an appointment
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* ── Progress line ──────────────────────────────────────── */}
        <div
          className="shrink-0 h-px mx-6 sm:mx-10 mb-4 overflow-hidden"
          style={{ background: "rgba(240,236,230,0.07)" }}
        >
          <motion.div
            className="h-full origin-left"
            style={{ scaleX: scrollYProgress, background: "rgba(201,169,110,0.5)" }}
          />
        </div>

      </div>
    </div>
  );
}
