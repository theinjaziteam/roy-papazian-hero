import { motion } from "motion/react";

const SERVICES = [
  { num: "I",   title: "Colour",       desc: "Balayage, highlights & full colour — blended for your tone." },
  { num: "II",  title: "Precision Cut", desc: "Architectural cuts tailored to face, texture & lifestyle." },
  { num: "III", title: "Spa",           desc: "Scalp rituals, keratin & deep-conditioning therapies." },
  { num: "IV",  title: "Grooming",      desc: "Classic shave, beard shaping & men's styling." },
];

export default function Services() {
  return (
    <section className="px-6 sm:px-10 py-20 sm:py-28">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="text-[11px] uppercase tracking-[0.22em] mb-16"
        style={{ color: "#c9a96e" }}
      >
        Services
      </motion.p>

      <div style={{ borderTop: "1px solid rgba(240,236,230,0.08)" }}>
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="flex items-start gap-6 sm:gap-12 py-8 sm:py-10"
            style={{ borderBottom: "1px solid rgba(240,236,230,0.08)" }}
          >
            <span
              className="font-display italic shrink-0 w-10 text-right"
              style={{ fontSize: "clamp(1.1rem,2vw,1.5rem)", color: "rgba(201,169,110,0.5)", fontWeight: 300 }}
            >
              {s.num}
            </span>
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3
                className="font-display"
                style={{ fontSize: "clamp(1.4rem,2.8vw,2.2rem)", color: "#f0ece6", fontWeight: 300 }}
              >
                {s.title}
              </h3>
              <p
                className="text-[13px] sm:text-[14px] leading-relaxed max-w-xs"
                style={{ color: "rgba(240,236,230,0.4)" }}
              >
                {s.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
