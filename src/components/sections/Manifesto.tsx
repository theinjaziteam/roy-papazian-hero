import { motion } from "motion/react";

export default function Manifesto() {
  return (
    <section className="px-6 sm:px-10 md:px-16 py-24 sm:py-32 md:py-40 max-w-4xl">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="text-[11px] uppercase tracking-[0.22em] mb-8"
        style={{ color: "#c9a96e" }}
      >
        Our Craft
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className="font-display italic leading-[1.18]"
        style={{
          fontSize: "clamp(1.8rem,4vw,3.2rem)",
          color: "#f0ece6",
          fontWeight: 300,
        }}
      >
        We believe a haircut is not maintenance —
        it is a statement. Every client who sits in
        our chair leaves with something that could
        not be bought off a shelf.
      </motion.p>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 h-px origin-left"
        style={{ background: "rgba(201,169,110,0.3)", maxWidth: "160px" }}
      />
    </section>
  );
}
