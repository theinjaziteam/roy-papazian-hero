import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Booking() {
  return (
    <section
      className="px-7 sm:px-12 py-24 sm:py-32 flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
      style={{ borderTop: "1px solid rgba(60,35,20,0.08)" }}
    >
      <div className="max-w-lg">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.22em] mb-6"
          style={{ color: "rgba(60,35,20,0.4)" }}
        >
          Reserve your visit
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display italic leading-[1.08]"
          style={{ fontSize: "clamp(2rem,5vw,3.8rem)", color: "rgba(60,35,20,0.9)", fontWeight: 300 }}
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
          border: "1px solid rgba(60,35,20,0.28)",
          color: "rgba(60,35,20,0.85)",
          borderRadius: "999px",
          paddingLeft: "10px", paddingRight: "22px",
          paddingTop: "10px", paddingBottom: "10px",
          fontSize: "12px", letterSpacing: "0.08em",
          textDecoration: "none", flexShrink: 0,
        }}
      >
        <span style={{
          width: "28px", height: "28px", borderRadius: "50%",
          background: "rgba(60,35,20,0.07)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <ArrowUpRight style={{ width: "14px", height: "14px" }} />
        </span>
        Book an appointment
      </motion.a>
    </section>
  );
}
