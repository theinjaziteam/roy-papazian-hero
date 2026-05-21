import { motion } from "motion/react";

const SERVICES = [
  { num: "I",   title: "Colour",        desc: "Balayage, highlights & full colour — blended for your tone." },
  { num: "II",  title: "Precision Cut", desc: "Architectural cuts tailored to face, texture & lifestyle." },
  { num: "III", title: "Spa",           desc: "Scalp rituals, keratin & deep-conditioning therapies." },
  { num: "IV",  title: "Grooming",      desc: "Classic shave, beard shaping & men's styling." },
];

export default function Services() {
  return (
    <section className="px-7 sm:px-12 py-20 sm:py-28" style={{ background: "#f0ece6", borderTop: "1px solid rgba(60,35,20,0.14)" }}>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="text-[10px] uppercase tracking-[0.22em] mb-14"
        style={{ color: "rgba(60,35,20,0.4)" }}
      >
        Services
      </motion.p>

      <div style={{ borderTop: "1px solid rgba(60,35,20,0.14)" }}>
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="flex items-start gap-8 sm:gap-14 py-7 sm:py-9"
            style={{ borderBottom: "1px solid rgba(60,35,20,0.14)" }}
          >
            <span
              className="font-display italic shrink-0 w-8 text-right"
              style={{ fontSize: "clamp(1rem,1.8vw,1.3rem)", color: "rgba(60,35,20,0.25)", fontWeight: 300 }}
            >
              {s.num}
            </span>
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3
                className="font-display"
                style={{ fontSize: "clamp(1.3rem,2.5vw,2rem)", color: "rgba(60,35,20,0.88)", fontWeight: 300 }}
              >
                {s.title}
              </h3>
              <p className="text-[13px] leading-relaxed max-w-xs" style={{ color: "rgba(60,35,20,0.45)" }}>
                {s.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
