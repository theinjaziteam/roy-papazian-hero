import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Booking() {
  return (
    <section className="bg-[rgba(60,35,20,0.95)] px-5 sm:px-8 md:px-14 py-24 md:py-32 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
      <div>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-[11px] uppercase tracking-[0.18em] text-white/40 mb-6"
        >
          Reserve your visit
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, delay: 0.06 }}
          className="text-[clamp(2rem,5vw,3.5rem)] font-normal tracking-tight text-white leading-[1.08] max-w-md"
        >
          Ready when<br />you are.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-4 text-[0.9rem] text-white/55 max-w-sm leading-relaxed"
        >
          Beydoun Street, Al Saadeh Building, 1st Floor —<br />
          facing ABC Aishti, Achrafieh, Beirut.
        </motion.p>
      </div>

      <motion.button
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-3 bg-[#f0ece6] text-[rgba(60,35,20,0.95)] rounded-full pl-3 pr-6 py-3 shrink-0"
      >
        <div className="bg-[rgba(60,35,20,0.12)] p-1.5 rounded-full">
          <ArrowUpRight className="w-4 h-4 text-[rgba(60,35,20,0.8)]" />
        </div>
        <span className="text-[0.9rem] font-normal">Book an appointment</span>
      </motion.button>
    </section>
  );
}
