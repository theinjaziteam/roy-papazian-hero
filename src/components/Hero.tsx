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

  // Measure the strip width after mount so translation is exact
  useEffect(() => {
    const measure = () => {
      if (!stripRef.current) return;
      const stripW = stripRef.current.scrollWidth;
      const vpW = window.innerWidth;
      // End position: last photo right edge sits ~40px from right
      setXEnd(-(stripW - vpW + 40));
    };
    requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Strip: starts with 40px left offset, ends fully scrolled
  const x = useTransform(scrollYProgress, [0.04, 0.94], [40, xEnd]);

  // Headline words stagger on load
  const headlineWords = ["Roy", "Papazian"];

  return (
    // 580vh gives ~72vh per photo — deliberate, unhurried pace
    <div ref={containerRef} style={{ height: "580vh" }}>
      <div className="sticky top-0 h-[100dvh] bg-[#f0ece6] overflow-hidden flex flex-col">

        {/* ── Navbar ──────────────────────────────────────────────── */}
        <nav className="flex items-center justify-between px-6 sm:px-10 py-5 shrink-0">
          <span className="text-[13px] tracking-tight text-[rgba(60,35,20,0.5)]">
            Achrafieh · Beirut
          </span>
          <ul className="hidden md:flex items-center gap-8 text-[13px] text-[rgba(60,35,20,0.7)]">
            {["Services", "Colour", "Spa", "Gallery"].map((item) => (
              <li key={item} className="cursor-pointer hover:text-[rgba(60,35,20,1)] transition-colors">
                {item}
              </li>
            ))}
          </ul>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 bg-[rgba(60,35,20,0.9)] text-white text-[12px] rounded-full pl-2 pr-4 py-2 hover:bg-[rgba(60,35,20,1)] transition-colors"
          >
            <div className="bg-white/20 p-1 rounded-full">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            Book Now
          </motion.button>
        </nav>

        {/* ── Headline ─────────────────────────────────────────────── */}
        <div className="px-6 sm:px-10 pb-5 sm:pb-7 shrink-0">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.8rem,7vw,6rem)] font-normal tracking-[-0.03em] text-[rgba(60,35,20,0.95)] leading-[0.95]"
            >
              {headlineWords.join(" ")}
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.7, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.8rem,7vw,6rem)] font-normal tracking-[-0.03em] text-[rgba(60,35,20,0.28)] leading-[0.95]"
            >
              Hair & Spa.
            </motion.p>
          </div>
        </div>

        {/* ── Horizontal photo strip ────────────────────────────────── */}
        <div className="flex-1 overflow-hidden relative min-h-0">
          <motion.div
            ref={stripRef}
            className="absolute inset-0 flex items-start gap-3 sm:gap-4 pt-1"
            style={{ x }}
          >
            {SCENES.map((scene) => (
              <div
                key={scene.src}
                className="shrink-0 flex flex-col gap-2.5 w-[76vw] sm:w-[42vw] md:w-[36vw]"
              >
                {/* Photo — height fills the strip area minus label */}
                <div
                  className="rounded-xl sm:rounded-2xl overflow-hidden w-full bg-[rgba(60,35,20,0.06)]"
                  style={{ height: "calc(100dvh - 260px)" }}
                >
                  <img
                    src={scene.src}
                    alt={scene.title}
                    className="w-full h-full object-cover object-center"
                    draggable={false}
                  />
                </div>

                {/* Label row */}
                <div className="flex items-center gap-3 px-0.5">
                  <span className="text-[10px] font-mono text-[rgba(60,35,20,0.3)] tracking-widest tabular-nums">
                    {scene.num}
                  </span>
                  <span className="w-px h-3 bg-[rgba(60,35,20,0.2)]" />
                  <span className="text-[14px] sm:text-[15px] text-[rgba(60,35,20,0.8)] tracking-tight">
                    {scene.title}
                  </span>
                </div>
              </div>
            ))}

            {/* End card — CTA */}
            <div className="shrink-0 w-[76vw] sm:w-[42vw] md:w-[36vw] flex flex-col justify-center items-start gap-5 px-4">
              <p className="text-[clamp(1.6rem,3.5vw,2.8rem)] font-normal tracking-tight text-[rgba(60,35,20,0.9)] leading-[1.1]">
                Ready to experience it<br />in person?
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 border border-[rgba(60,35,20,0.25)] text-[rgba(60,35,20,0.85)] text-[13px] rounded-full pl-2.5 pr-5 py-2.5 hover:border-[rgba(60,35,20,0.6)] transition-colors"
              >
                <div className="bg-[rgba(60,35,20,0.08)] p-1 rounded-full">
                  <ArrowUpRight className="w-4 h-4 text-[rgba(60,35,20,0.7)]" />
                </div>
                Book an appointment
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* ── Scroll progress line ──────────────────────────────────── */}
        <div className="shrink-0 h-px mx-6 sm:mx-10 mb-4 bg-[rgba(60,35,20,0.08)] overflow-hidden">
          <motion.div
            className="h-full bg-[rgba(60,35,20,0.35)] origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>

      </div>
    </div>
  );
}
