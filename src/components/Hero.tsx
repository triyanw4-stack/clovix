import { motion } from "motion/react";
import { HeroGraphic } from "./HeroGraphic";
import svgPaths from "../imports/svg-175rbpgoyn";

export function Hero() {
  return (
    <div className="relative z-10 flex flex-col items-center pt-[140px] px-6 text-center max-w-[1512px] mx-auto">
      
      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col gap-6 items-center max-w-[800px]"
      >
        <h1 className="text-[40px] md:text-[56px] leading-[1.1] tracking-[-1.12px] font-bold text-[#1f1f1f]">
          Turn Every Leads Into A <br className="hidden md:block" />
          Closed Sale with <span className="text-[#5a1a5f]">Clovix</span>
        </h1>
        
        <p className="text-[16px] md:text-[18px] text-[#6d6d6d] leading-relaxed max-w-[687px]">
          Clovix uses AI to transform your call center into a high-conversion powerhouse. No more missed opportunities just smart, actionable insights for every lead
        </p>

        <motion.button
          onClick={() => document.getElementById('outcome')?.scrollIntoView({ behavior: 'smooth' })}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#5A1A5F] flex items-center gap-2 pl-6 pr-4 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
        >
          <span>Join Waitlist</span>
          <div className="w-6 h-6 flex items-center justify-center relative">
              <svg width="7" height="12" viewBox="0 0 6.75 12" fill="none">
                 <path d={svgPaths.p3ae08600} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
          </div>
        </motion.button>
      </motion.div>

      {/* Hero Graphic */}
      <div className="w-full mt-8 md:mt-0">
         <HeroGraphic />
      </div>

    </div>
  );
}
