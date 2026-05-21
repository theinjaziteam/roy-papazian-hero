import { ChevronRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const NAV_ITEMS = [
  { label: "Services",  hasDropdown: false },
  { label: "Colour",    hasDropdown: true  },
  { label: "Spa",       hasDropdown: false },
  { label: "Gallery",   hasDropdown: false },
];

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-10">
      {/* Left spacer */}
      <div className="flex-1 hidden md:block" />

      {/* Center menu */}
      <ul className="hidden md:flex items-center gap-8 text-[rgb(45,45,45)] font-normal text-sm">
        {NAV_ITEMS.map(({ label, hasDropdown }) => (
          <li
            key={label}
            className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group"
          >
            {label}
            {hasDropdown && (
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            )}
          </li>
        ))}
      </ul>

      {/* Mobile logo */}
      <div className="md:hidden">
        <span className="font-regular tracking-tighter text-xl text-[rgba(60,35,20,0.9)]">
          ROY P.
        </span>
      </div>

      {/* Right CTA */}
      <div className="flex-1 flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center bg-[rgba(60,35,20,0.8)] text-white rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3 hover:bg-[rgba(60,35,20,1)] transition-colors group"
        >
          <div className="bg-white/20 p-1 md:p-1.5 rounded-full flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
          <span className="text-xs md:text-sm font-normal">Book Now</span>
        </motion.button>
      </div>
    </nav>
  );
}
