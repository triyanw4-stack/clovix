import React from "react";
import { motion } from "motion/react";
import svgPaths from "../imports/svg-5gebu1ebla";

// --- Components ---

// Standard motion variants for reusability
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1, 
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const BrandIcon = ({ path, viewBox }: { path: string; viewBox: string }) => (
    <motion.div 
      className="w-8 h-8 rounded-full bg-[#1d293d]/50 border border-white/10 flex items-center justify-center hover:bg-[#1d293d] transition-colors cursor-pointer group"
      whileHover={{ scale: 1.1, backgroundColor: "#1d293d" }}
      whileTap={{ scale: 0.95 }}
    >
      <svg className="w-[14px] h-[14px]" viewBox={viewBox} fill="none">
        <path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white group-hover:text-white/80 transition-colors" />
      </svg>
    </motion.div>
);

export const Footer = () => {
  return (
    <footer className="w-full bg-white p-4 md:p-6 pb-6">
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-[1512px] mx-auto min-h-[600px] lg:h-[725px]">
        
        {/* Left Card - Dark */}
        <motion.div 
          className="flex-1 bg-[#120513] rounded-[24px] p-8 md:p-16 flex flex-col justify-between relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          
          {/* Background Glow */}
          <motion.div 
            className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#916694] opacity-[0.25] blur-[150px] rounded-full pointer-events-none" 
            animate={{ 
              opacity: [0.2, 0.3, 0.2],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Top Content */}
          <div className="relative z-10">
            {/* Logo */}
            <motion.h1 
              className="text-white text-[42px] font-bold tracking-tight mb-24"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              clovix
            </motion.h1>

            <motion.h2 
              className="text-white text-[24px] md:text-[28px] font-semibold mb-4 leading-tight text-balance"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Turn every call into clear actions.
            </motion.h2>
            <motion.p 
              className="text-white/50 text-lg md:text-xl font-medium max-w-[400px] leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Built to help service teams capture context, follow up faster, and close more jobs.
            </motion.p>
          </div>

          {/* Bottom Content */}
          <div className="relative z-10 mt-12">
            <motion.h3 
              className="text-white text-[28px] md:text-[36px] font-bold mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Stay Connected
            </motion.h3>
            <motion.div 
              className="flex items-center gap-5"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
               {/* Facebook */}
               <motion.div variants={fadeInUp} custom={1}>
                 <BrandIcon path={svgPaths.p87ca680} viewBox="0 0 9.18 15.54" />
               </motion.div>
               
               {/* Instagram */}
               <motion.div 
                 variants={fadeInUp} 
                 custom={2}
                 className="w-8 h-8 rounded-full bg-[#1d293d]/50 border border-white/10 flex items-center justify-center hover:bg-[#1d293d] transition-colors cursor-pointer group"
                 whileHover={{ scale: 1.1, backgroundColor: "#1d293d" }}
                 whileTap={{ scale: 0.95 }}
               >
                  <svg className="w-[14px] h-[14px] text-white" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="12" height="12" rx="3" />
                      <circle cx="8" cy="8" r="3" />
                      <line x1="12.5" y1="3.5" x2="12.51" y2="3.5" />
                  </svg>
               </motion.div>

               {/* LinkedIn */}
               <motion.div variants={fadeInUp} custom={3}>
                 <BrandIcon path={svgPaths.pd44cd00} viewBox="0 0 10 11" />
               </motion.div>
               
               {/* Twitter/X */}
               <motion.div variants={fadeInUp} custom={4}>
                 <BrandIcon path={svgPaths.p5bab900} viewBox="0 0 16 14" />
               </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Card - Light */}
        <motion.div 
          className="flex-1 bg-[#f6f6f6] rounded-[24px] p-8 md:p-16 flex flex-col justify-between"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          
          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 content-start">
            
            {/* Column 1 */}
            <motion.div 
              className="flex flex-col gap-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h4 className="text-[#1f1f1f] text-xl font-bold">Product</h4>
              <div className="flex flex-col gap-4">
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">How It Works</a>
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">Features</a>
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">Solutions</a>
              </div>
            </motion.div>

            {/* Column 2 */}
            <motion.div 
              className="flex flex-col gap-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <h4 className="text-[#1f1f1f] text-xl font-bold">Resources</h4>
              <div className="flex flex-col gap-4">
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">Help Center</a>
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">Use Cases</a>
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">FAQs</a>
              </div>
            </motion.div>

            {/* Column 3 */}
            <motion.div 
              className="flex flex-col gap-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <h4 className="text-[#1f1f1f] text-xl font-bold">Company</h4>
              <div className="flex flex-col gap-4">
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">About Clovix</a>
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">Blog</a>
                <a href="#" className="text-[#6d6d6d] hover:text-[#5a1a5f] transition-colors hover:translate-x-1 duration-200 inline-block">Careers</a>
              </div>
            </motion.div>

          </div>

          {/* Copyright */}
          <motion.div 
            className="mt-12 md:mt-0 flex justify-center md:justify-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <p className="text-[#6d6d6d] text-base">© 2026 Clovix. All rights reserved.</p>
          </motion.div>
        </motion.div>

      </div>
    </footer>
  );
};
