import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const WORDS = [
  "Colour", "·", "Precision", "·", "Spa", "·", "Achrafieh",
  "·", "Colour", "·", "Precision", "·", "Spa", "·", "Achrafieh", "·",
];

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Scroll speeds up the marquee by adding to a base speed via translateX
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <div
      ref={ref}
      className="overflow-hidden py-10 sm:py-14"
      style={{ borderTop: "1px solid rgba(240,236,230,0.08)", borderBottom: "1px solid rgba(240,236,230,0.08)" }}
    >
      <motion.div className="flex whitespace-nowrap" style={{ x }}>
        {[...WORDS, ...WORDS, ...WORDS].map((w, i) => (
          <span
            key={i}
            className="font-display italic shrink-0 pr-6 sm:pr-10"
            style={{
              fontSize: "clamp(2rem,4.5vw,3.5rem)",
              color: i % 2 === 0 ? "rgba(240,236,230,0.12)" : "rgba(201,169,110,0.35)",
              fontWeight: 300,
            }}
          >
            {w}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
