import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const WORDS = [
  "Colour", "·", "Precision Cut", "·", "Hair & Spa", "·", "Achrafieh", "·",
  "Balayage", "·", "Keratin", "·", "Beard", "·", "Beirut", "·",
  "Colour", "·", "Grooming", "·", "Roy Papazian", "·", "Since 2010", "·",
];

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <div
      ref={ref}
      className="overflow-hidden py-12 sm:py-16"
      style={{
        background: "#f0ece6",
        borderTop: "1px solid rgba(60,35,20,0.18)",
        borderBottom: "1px solid rgba(60,35,20,0.18)",
      }}
    >
      <motion.div className="flex whitespace-nowrap" style={{ x }}>
        {[...WORDS, ...WORDS, ...WORDS].map((w, i) => (
          <span
            key={i}
            className="font-display shrink-0 pr-8"
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              color: w === "·"
                ? "rgba(60,35,20,0.2)"
                : i % 6 === 0
                  ? "rgba(60,35,20,0.75)"
                  : i % 3 === 0
                    ? "rgba(60,35,20,0.45)"
                    : "rgba(60,35,20,0.28)",
              fontWeight: w === "·" ? 300 : 700,
              letterSpacing: w === "·" ? "0" : "0.04em",
              textTransform: "uppercase",
            }}
          >
            {w}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
