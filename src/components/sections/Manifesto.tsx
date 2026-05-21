import { motion } from "motion/react";

export default function Manifesto() {
  return (
    <section
      style={{ background: "#130c06" }}
      className="px-7 sm:px-12 md:px-20 py-28 sm:py-40"
    >
      <div className="max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.22em] mb-10"
          style={{ color: "rgba(240,236,230,0.35)" }}
        >
          Our belief
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-display leading-[1.0]"
          style={{
            fontSize: "clamp(2.2rem, 4.2vw, 4rem)",
            color: "rgba(240,236,230,0.88)",
            fontWeight: 700,
            letterSpacing: "0.02em",
            textTransform: "uppercase",
          }}
        >
          A haircut is not maintenance —<br />
          it is a statement. Every client<br />
          who sits in our chair leaves with<br />
          something that could not be<br />
          bought off a shelf.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: "48px",
            height: "1px",
            background: "rgba(240,236,230,0.15)",
            maxWidth: "140px",
            transformOrigin: "left",
          }}
        />
      </div>
    </section>
  );
}
