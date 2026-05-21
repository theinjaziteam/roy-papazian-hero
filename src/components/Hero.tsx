import { motion } from "motion/react";
import Navbar from "./Navbar";
import HeroBadge from "./HeroBadge";
import BottomLeftCard from "./BottomLeftCard";
import BottomRightCorner from "./BottomRightCorner";

export default function Hero() {
  return (
    <div className="min-h-screen bg-[#f0ece6] p-3 sm:p-4 pb-0 flex flex-col">
      {/* Inner card — image background, rounded top corners */}
      <section
        className="relative flex-1 flex flex-col overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3.5rem]"
        style={{ minHeight: "calc(100dvh - 0.75rem)" }}
      >
        {/* Background image */}
        <img
          src="https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=122106886616283964"
          alt="Roy Papazian Hair & Spa — Achrafieh, Beirut"
          className="absolute inset-0 w-full h-full object-cover object-center"
          draggable={false}
        />

        {/* Gradient overlay — dark at top for nav legibility, dark at bottom for card contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/5 to-black/50 pointer-events-none" />

        {/* Content layer */}
        <div className="relative z-10 flex flex-col flex-1">
          <Navbar />

          {/* Centre copy */}
          <div className="flex-1 flex flex-col items-center justify-center px-5 sm:px-8 text-center -mt-12 sm:-mt-16">
            <HeroBadge />

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-3 text-[clamp(2.6rem,9vw,6.5rem)] font-normal tracking-[-0.02em] text-white leading-[1.04]"
            >
              Timeless Hair.
              <br />
              Elevated.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-4 sm:mt-5 text-[clamp(0.8rem,1.8vw,1.05rem)] font-normal text-white/70 max-w-[22rem] sm:max-w-sm md:max-w-md leading-relaxed"
            >
              Custom colour, precision cuts &amp; spa treatments —<br className="hidden sm:block" />
              crafted for you in the heart of Beirut.
            </motion.p>
          </div>

          {/* Bottom row — absolute cards sit here */}
          <div className="relative h-28 sm:h-32 md:h-36 lg:h-40 shrink-0">
            <BottomLeftCard />
            <BottomRightCorner />
          </div>
        </div>
      </section>
    </div>
  );
}
