import { motion } from "motion/react";

const SERVICES = [
  { title: "Colour", desc: "Balayage, highlights & full colour — blended for your tone." },
  { title: "Precision Cut", desc: "Architectural cuts tailored to face, texture & lifestyle." },
  { title: "Spa Treatments", desc: "Scalp rituals, keratin, and deep-conditioning therapies." },
  { title: "Grooming", desc: "Classic shave, beard shaping & men's styling." },
];

export default function Services() {
  return (
    <section className="bg-[#f0ece6] px-5 sm:px-8 md:px-14 py-24 md:py-32">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="text-[11px] uppercase tracking-[0.18em] text-[rgba(60,35,20,0.5)] mb-6"
      >
        What we do
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, delay: 0.06 }}
        className="text-[clamp(2rem,5vw,3.5rem)] font-normal tracking-tight text-[rgba(60,35,20,0.95)] leading-[1.08] mb-14 md:mb-20 max-w-lg"
      >
        Every service,<br />elevated.
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[rgba(60,35,20,0.12)]">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            className="bg-[#f0ece6] p-8 md:p-10 flex flex-col gap-3"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[rgba(60,35,20,0.4)]">
              0{i + 1}
            </span>
            <h3 className="text-[1.25rem] md:text-[1.5rem] font-normal text-[rgba(60,35,20,0.95)] tracking-tight">
              {s.title}
            </h3>
            <p className="text-[0.875rem] md:text-[0.9375rem] text-[rgba(60,35,20,0.55)] leading-relaxed">
              {s.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
