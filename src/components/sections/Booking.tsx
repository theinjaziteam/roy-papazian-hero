import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Booking() {
  return (
    <section
      style={{ background: "#130c06" }}
      className="px-7 sm:px-12 py-28 sm:py-36 flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
    >
      <div className="max-w-lg">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.22em] mb-6"
          style={{ color: "rgba(240,236,230,0.35)" }}
        >
          Reserve your visit
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display leading-[0.95]"
          style={{
            fontSize: "clamp(2.4rem, 5.5vw, 5rem)",
            color: "rgba(240,236,230,0.9)",
            fontWeight: 700,
            letterSpacing: "0.02em",
            textTransform: "uppercase",
          }}
        >
          When you are ready,<br />we are here.
        </motion.h2>
      </div>

      <motion.a
        href="#reserve"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        style={{
          display: "flex", alignItems: "center", gap: "10px",
          border: "1px solid rgba(240,236,230,0.25)",
          color: "rgba(240,236,230,0.85)",
          borderRadius: "999px",
          paddingLeft: "10px", paddingRight: "22px",
          paddingTop: "10px", paddingBottom: "10px",
          fontSize: "12px", letterSpacing: "0.08em",
          textDecoration: "none", flexShrink: 0,
        }}
      >
        <span style={{
          width: "28px", height: "28px", borderRadius: "50%",
          background: "rgba(240,236,230,0.08)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <ArrowUpRight style={{ width: "14px", height: "14px" }} />
        </span>
        Book an appointment
      </motion.a>
    </section>
  );
}
