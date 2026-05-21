import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Booking() {
  return (
    <section
      className="px-6 sm:px-10 py-24 sm:py-32 flex flex-col md:flex-row items-start md:items-end justify-between gap-12"
      style={{ borderTop: "1px solid rgba(240,236,230,0.08)" }}
    >
      <div className="max-w-lg">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-[11px] uppercase tracking-[0.22em] mb-6"
          style={{ color: "#c9a96e" }}
        >
          Reserve your visit
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display italic leading-[1.05]"
          style={{ fontSize: "clamp(2rem,5vw,4rem)", color: "#f0ece6", fontWeight: 300 }}
        >
          When you are ready,<br />we are here.
        </motion.h2>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-3 text-[12px] rounded-full pl-3 pr-6 py-3 shrink-0 tracking-wide transition-all"
        style={{
          border: "1px solid rgba(201,169,110,0.4)",
          color: "#c9a96e",
          background: "rgba(201,169,110,0.06)",
        }}
      >
        <div className="p-1.5 rounded-full" style={{ background: "rgba(201,169,110,0.12)" }}>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
        Book an appointment
      </motion.button>
    </section>
  );
}
