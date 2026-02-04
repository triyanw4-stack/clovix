import { motion } from "motion/react";
import svgPaths from "../imports/svg-27s2gu602x";

export function CostSection() {
  return (
    <div className="relative w-full max-w-[1512px] mx-auto px-4 md:px-[120px] py-[56px] md:py-[96px] flex flex-col-reverse md:flex-row gap-12 md:gap-[148px] items-center justify-between">
      
      {/* Left Column: Revenue Chart - Pixel Perfect Recreation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-[512px] bg-white rounded-[24px] shrink-0 shadow-[0px_20px_25px_-17.5px_rgba(107,12,114,0.11)]"
      >
        {/* Border wrapper to match Container.tsx border logic */}
        <div className="absolute inset-0 border border-[#f6f6f6] rounded-[24px] pointer-events-none z-20" />
        
        <div className="relative z-10 overflow-hidden rounded-[24px] p-[1px]"> {/* p-[1px] simulates the p-[0.963px] from Figma */}
            
            {/* Header Section */}
            <div className="bg-[#f8fafc]/50 h-[69px] relative w-full border-b border-[#f1f5f9]">
                <div className="flex items-center justify-between px-6 h-full">
                    <div className="flex flex-col gap-1">
                        <p className="font-semibold text-[#0f172b] text-[14px]">Revenue Performance</p>
                        <p className="font-normal text-[#62748e] text-[12px]">Last 30 Days</p>
                    </div>
                    
                    {/* Projected Badge */}
                    <div className="bg-white rounded-[8px] border border-[#e2e8f0] shadow-sm flex items-center gap-2 px-3 py-2">
                        <div className="bg-[#5a1a5f] rounded-full size-2" />
                        <p className="font-semibold text-[#45556c] text-[12px]">Projected</p>
                    </div>
                </div>
            </div>

            {/* Chart Body */}
            <div className="w-full px-6 pt-6 pb-0">
                
                {/* Graph Container */}
                <div className="relative h-[160px] w-full">
                    
                    {/* Background Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                        {[0, 1, 2, 3].map((_, i) => (
                             <div key={i} className="w-full h-[1px] bg-[#f1f5f9]" />
                        ))}
                    </div>

                    {/* Bars Container - using absolute positioning as per Figma */}
                    <div className="absolute inset-0 w-full">
                        {/* Note: The widths are percentage based on 462px width in Figma, 
                            but we need it to be responsive. 
                            Figma Width: 462px. Bar Width: 50.769px (~11%). Gap: ~8px.
                            We will use flex or grid to approximate if we want responsiveness, 
                            or absolute percentages if we want exactness.
                            Given "pixel perfect" request for the specific look, I will use absolute positioning 
                            scaled to the container width, or use a viewBox if it was SVG.
                            Since it's HTML, I'll use percentages for left position to make it responsive 
                            within the container.
                        */}
                        
                        {/* Purple Ghost Bars (Projected?) */}
                        <Bar 
                            height="60%" // 96px / 160px
                            left="0%" 
                            color="bg-[#5a1a5f]" 
                            opacity="opacity-20"
                            delay={0}
                        />
                        <Bar 
                            height="65%" // 104px
                            left="12.7%" // 58.76 / 462
                            color="bg-[#5a1a5f]" 
                            opacity="opacity-20"
                            delay={0.1}
                        />
                        <Bar 
                            height="70%" // 112px
                            left="25.4%" // 117.51
                            color="bg-[#5a1a5f]" 
                            opacity="opacity-20"
                            delay={0.2}
                        />
                        <Bar 
                            height="75%" // 120px
                            left="38.1%" // 176.27
                            color="bg-[#5a1a5f]" 
                            opacity="opacity-20"
                            delay={0.3}
                        />
                        <Bar 
                            height="80%" // 128px
                            left="50.8%" // 235.03
                            color="bg-[#5a1a5f]" 
                            opacity="opacity-20"
                            delay={0.4}
                        />

                        {/* Solid Grey Bars */}
                        <Bar 
                            height="50%" // 80px
                            left="63.5%" // 293.79
                            color="bg-[#ded1df]" 
                            opacity="opacity-80"
                            delay={0.5}
                        />
                        <Bar 
                            height="40%" // 64px
                            left="76.2%" // 352.54
                            color="bg-[#ded1df]" 
                            opacity="opacity-80"
                            delay={0.6}
                        />

                        {/* Red Bar */}
                        <Bar 
                            height="30%" // 48px
                            left="89%" // 411.3
                            color="bg-[#ff637e]" 
                            opacity="opacity-80"
                            delay={0.7}
                        />
                    </div>
                </div>

                {/* X Axis Labels */}
                <div className="flex justify-between items-start pt-2 pb-6">
                    {["WEEK 1", "WEEK 2", "WEEK 3", "WEEK 4"].map((text, i) => (
                        <span 
                            key={i} 
                            className={`text-[10px] uppercase tracking-[0.5px] font-normal ${i === 3 ? 'text-[#ff2056]' : 'text-[#90a1b9]'}`}
                        >
                            {text}
                        </span>
                    ))}
                </div>

            </div>

            {/* Footer Stats */}
            <div className="h-[81px] relative w-full border-t border-[#f1f5f9] flex">
                
                {/* Conversion Rate */}
                <div className="flex-1 p-4 pr-0 border-r border-[#f1f5f9]">
                    <div className="flex flex-col gap-1">
                        <p className="text-[#62748e] text-[12px]">Conversion Rate</p>
                        <div className="flex items-center gap-2">
                             <span className="text-[#0f172b] text-[20px] font-bold">12.4%</span>
                             <div className="bg-[#fff1f2] rounded-[4px] px-2 h-[20px] flex items-center gap-1">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d={svgPaths.p9a2cd00} stroke="#FF2056" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d={svgPaths.p1d9c1880} stroke="#FF2056" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="text-[#ff2056] text-[12px] font-bold">-4.2%</span>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Est Lost Revenue */}
                <div className="flex-1 p-4 bg-[#fff1f2]/30">
                    <div className="flex flex-col gap-1">
                         <p className="text-[#ec003f] text-[12px] font-bold">Est. Lost Revenue</p>
                         <p className="text-[#ec003f] text-[20px] font-bold">-$14,250</p>
                    </div>
                </div>

            </div>
        </div>
      </motion.div>

      {/* Right Column: Text Content (Unchanged) */}
      <div className="relative z-10 flex flex-col gap-12 items-start w-full md:w-1/2">
        <div className="flex flex-col gap-6 items-start">
             <div className="px-4 py-2 rounded-full border border-[#ded1df] bg-transparent">
                <span className="text-[#5a1a5f] font-medium text-[16px]">The Cost</span>
            </div>

            <div className="flex flex-col gap-6 w-full">
                <h2 className="text-[28px] md:text-[44px] leading-tight font-bold text-[#1f1f1f] tracking-[-0.88px]">
                    It’s Not Just Messy. <br />
                    It’s Expensive.
                </h2>
                <p className="text-[#6d6d6d] text-[16px] leading-relaxed">
                    When context is lost, trust is broken. Clients don't like repeating themselves, and missed follow-ups quietly kill your close rate.
                </p>
            </div>
        </div>

        <div className="flex gap-6 w-full">
            {/* Stat Card 1 */}
            <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-5 rounded-[16px] border border-[#e2e8f0] shadow-sm flex flex-col gap-2 w-full max-w-[276px]"
            >
                <div className="flex items-center gap-2 mb-2">
                     <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d={svgPaths.pbbd2180} stroke="#6D6D6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d={svgPaths.p2f370900} stroke="#6D6D6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                     </svg>
                     <span className="text-[#6d6d6d] font-medium text-[14px]">Time Wasted</span>
                </div>
                <span className="text-[#5a1a5f] text-[36px] font-bold">42%</span>
                <span className="text-[#6d6d6d] text-[16px]">Leads never followed up</span>
            </motion.div>

            {/* Stat Card 2 */}
            <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-5 rounded-[16px] border border-[#e2e8f0] shadow-sm flex flex-col gap-2 w-full max-w-[276px]"
            >
                <div className="flex items-center gap-2 mb-2">
                     <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                         <path d={svgPaths.p381c81f1} stroke="#6D6D6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                     </svg>
                     <span className="text-[#6d6d6d] font-medium text-[14px]">Difficulty</span>
                </div>
                <span className="text-[#5a1a5f] text-[36px] font-bold">7x</span>
                <span className="text-[#6d6d6d] text-[16px]">Harder to close cold leads</span>
            </motion.div>
        </div>
      </div>
    </div>
  );
}

// Helper component for animated bars
function Bar({ height, left, color, opacity, delay }: { height: string, left: string, color: string, opacity: string, delay: number }) {
    return (
        <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay, type: "spring", stiffness: 50, damping: 15 }}
            style={{ 
                height: height, 
                left: left, 
                transformOrigin: "bottom" 
            }}
            className={`absolute bottom-0 w-[11%] rounded-t-full ${color} ${opacity} hover:brightness-110 transition-all`}
        />
    );
}
