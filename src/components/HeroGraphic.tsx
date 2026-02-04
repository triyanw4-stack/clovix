import { motion, useScroll, useTransform } from "motion/react";
import svgPaths from "../imports/svg-175rbpgoyn";
import scrollSvgPaths from "../imports/svg-zclqlzki0r";
import frameSvgPaths from "../imports/svg-g1d5anrf5n";

const floatingAnimation = {
  y: [-10, 10],
  transition: {
    duration: 3,
    repeat: Infinity,
    repeatType: "mirror" as const,
    ease: "easeInOut",
  },
};

const pulseAnimation = {
  scale: [1, 1.05, 1],
  opacity: [0.8, 1, 0.8],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

export function HeroGraphic() {

  const scrollToProblem = () => {
    const element = document.getElementById("the-problem");
    if (element) {
        const navbarHeight = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
  };

  return (
    <div className="relative w-full max-w-[1262px] mx-auto aspect-[1262/541] mt-4 md:mt-24">
       {/* Background Arc Circle */}
      <div className="absolute left-[12.84%] top-[13.86%] w-[74.32%] aspect-square">
        <svg className="block size-full" fill="none" viewBox="0 0 938 938">
          <circle
            cx="469"
            cy="469"
            r="466"
            stroke="url(#paint0_linear_1_703)"
            strokeWidth="6"
          />
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="paint0_linear_1_703"
              x1="469"
              x2="469"
              y1="0"
              y2="938"
            >
              <stop offset="0.0742824" stopColor="#BB36C5" stopOpacity="0" />
              <stop offset="0.325147" stopColor="#5A1A5F" stopOpacity="0.22" />
              <stop offset="0.537785" stopColor="#611C66" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Center Logo (Group9) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-[12.75%_37.39%_73.04%_37.32%]"
      >
        <svg className="block size-full" fill="none" viewBox="0 0 319.079 76.8538">
          <g id="Group 4555">
            <path d={svgPaths.p2374ea00} fill="var(--fill-0, #3B2866)" />
            <path d={svgPaths.p18cdf900} fill="var(--fill-0, #3B2866)" />
            <path d={svgPaths.p2c54ad00} fill="var(--fill-0, #3B2866)" />
            <path d={svgPaths.p18f70f00} fill="var(--fill-0, #3B2866)" />
            <path d={svgPaths.p32ee6600} fill="var(--fill-0, #3B2866)" />
            <path d={svgPaths.p3ae87a70} fill="var(--fill-0, #3B2866)" />
            <path d={svgPaths.p24863b80} fill="var(--fill-0, #E9CD4B)" />
            <path d={svgPaths.p22c26580} fill="var(--fill-0, #E9CD4B)" />
            <path d={svgPaths.p3df22800} fill="var(--fill-0, #3B2866)" />
          </g>
        </svg>
      </motion.div>

      {/* Scroll Indicator Arrow */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[48%] -translate-x-1/2 flex flex-col gap-[8px] items-center cursor-pointer z-20"
        onClick={scrollToProblem}
      >
        <div className="content-stretch flex flex-col gap-[8px] items-center relative">
            <p className="font-sans font-normal leading-[normal] min-w-full not-italic relative shrink-0 text-[#6d6d6d] text-[16px] text-center whitespace-pre-wrap">Scroll Down</p>
            <div className="h-[19.708px] relative shrink-0 w-[15px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9998 19.7084">
                    <g id="Union">
                        <path d={scrollSvgPaths.pfd6c000} fill="url(#paint0_linear_4_62)" />
                        <path d={scrollSvgPaths.pafbf580} fill="url(#paint1_linear_4_62)" />
                        <path d={scrollSvgPaths.p29f17180} fill="url(#paint2_linear_4_62)" />
                    </g>
                    <defs>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_62" x1="7.49991" x2="7.49991" y1="1.49012e-08" y2="19.7084">
                        <stop stopColor="#BB36C5" stopOpacity="0" />
                        <stop offset="1" stopColor="#5A1A5F" />
                        </linearGradient>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_4_62" x1="7.49991" x2="7.49991" y1="1.49012e-08" y2="19.7084">
                        <stop stopColor="#BB36C5" stopOpacity="0" />
                        <stop offset="1" stopColor="#5A1A5F" />
                        </linearGradient>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_4_62" x1="7.49991" x2="7.49991" y1="1.49012e-08" y2="19.7084">
                        <stop stopColor="#BB36C5" stopOpacity="0" />
                        <stop offset="1" stopColor="#5A1A5F" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        </div>
      </motion.div>

      {/* Green Phone Icon (Group) */}
      <motion.div 
        animate={floatingAnimation}
        className="absolute inset-[47.59%_79.81%_31.48%_5.57%]"
      >
        <svg className="block size-full" fill="none" viewBox="0 0 52.7671 53.8622">
          <g>
            <path d={frameSvgPaths.p15aec100} fill="url(#paint0_linear_5_848)" />
            <path d={frameSvgPaths.pa591780} fill="var(--fill-0, white)" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_5_848" x1="7.72756" x2="45.8059" y1="45.9742" y2="8.67009">
              <stop stopColor="#509C1C" />
              <stop offset="1" stopColor="#BEF42A" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Red Phone Icon (Group1) */}
      <motion.div 
         animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 0.5 } }}
         className="absolute inset-[47.59%_6%_31.48%_79.39%]"
      >
        <svg className="block size-full" fill="none" viewBox="0 0 52.7669 53.8621">
          <g>
            <path d={frameSvgPaths.p1cf96f80} fill="url(#paint0_linear_5_856)" />
            <path d={frameSvgPaths.p3b606480} fill="var(--fill-0, white)" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_5_856" x1="7.16236" x2="45.9881" y1="46.551" y2="8.51468">
              <stop stopColor="#D3061A" />
              <stop offset="1" stopColor="#FF615B" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Message Bubble (Group4) */}
      <motion.div
        animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 1 } }} 
        className="absolute inset-[17.18%_92.75%_67.29%_-0.03%] flex items-center justify-center"
      >
        <div className="-rotate-16 w-full h-full">
            <svg className="block size-full" fill="none" viewBox="0 0 76.7486 65.4316">
            <g>
                <g>
                <path d={svgPaths.pff34980} fill="var(--fill-0, #65B1F8)" />
                <path d={svgPaths.pff34980} fill="url(#paint0_linear_1_705)" />
                </g>
                <path clipRule="evenodd" d={svgPaths.p14e26e00} fill="url(#paint1_linear_1_705)" fillRule="evenodd" />
            </g>
            <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_705" x1="33.9196" x2="71.1001" y1="57.7254" y2="22.3013">
                <stop stopColor="#4483BE" />
                <stop offset="1" stopColor="#96CCFF" />
                </linearGradient>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_705" x1="9.39594" x2="51.6304" y1="51.1496" y2="5.85409">
                <stop stopColor="#00399A" />
                <stop offset="1" stopColor="#367BF1" />
                </linearGradient>
            </defs>
            </svg>
        </div>
      </motion.div>

      {/* Headset (Group8) */}
      <motion.div
        animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 1.5 } }} 
        className="absolute inset-[17.33%_0.08%_67.74%_93.57%] flex items-center justify-center"
      >
        <div className="rotate-16 w-full h-full">
            <svg className="block size-full" fill="none" viewBox="0 0 64.4529 65.5793">
            <g>
                <g>
                <path d={svgPaths.p2f689100} fill="url(#paint0_linear_1_638)" />
                <path d={svgPaths.p2f689100} fill="url(#paint1_linear_1_638)" />
                </g>
                <g>
                <path d={svgPaths.p8a89b00} fill="var(--fill-0, white)" />
                <path d={svgPaths.p9586bf0} fill="var(--fill-0, white)" />
                </g>
            </g>
            <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_638" x1="9.6877" x2="55.5504" y1="55.7265" y2="10.6516">
                <stop stopColor="#509C1C" />
                <stop offset="1" stopColor="#BEF42A" />
                </linearGradient>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_638" x1="63.8402" x2="1.76382" y1="9.12331" y2="65.0157">
                <stop stopColor="#E879F0" />
                <stop offset="1" stopColor="#5A1A5F" />
                </linearGradient>
            </defs>
            </svg>
        </div>
      </motion.div>

      {/* Microphone/Wave (Group2 -> Group3 & Group5) */}
      <motion.div
        animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 0.8 } }} 
        className="absolute inset-[83.4%_93.38%_3.77%_1.15%]"
      >
        <div className="relative w-full h-full">
            <div className="absolute top-0 left-0 w-[26.37px] md:w-[55.481px] h-[28.37px] md:h-[55.941px] rotate-[-16.31deg] skew-x-[-0.62deg]">
                 <div className="opacity-25 relative size-full">
                    <svg className="block size-full" fill="none" viewBox="0 0 55.4811 55.9408">
                        <path d={svgPaths.p1c0eb200} fill="url(#paint0_linear_1_654)" />
                        <defs>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_654" x1="8.1249" x2="47.6773" y1="47.7483" y2="8.51609">
                            <stop stopColor="#121212" />
                            <stop offset="1" stopColor="#515151" />
                        </linearGradient>
                        </defs>
                    </svg>
                </div>
            </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:top-[20%] md:left-[25%] md:translate-x-0 md:translate-y-0 w-[8.9px] md:w-[18.936px] h-[12.39px] md:h-[26.204px] rotate-[-16.31deg] skew-x-[-0.62deg]">
                <div className="opacity-25 relative size-full">
                    <svg className="block size-full" fill="none" viewBox="0 0 18.9357 26.2038">
                        <path d={svgPaths.p24505e80} fill="url(#paint0_linear_1_650)" />
                        <path d={svgPaths.p3f2b8900} fill="url(#paint1_linear_1_650)" />
                        <defs>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_650" x1="17.0245" x2="0.557387" y1="1.54443" y2="17.8838">
                            <stop stopColor="#C4C4C4" />
                            <stop offset="0.0022" stopColor="#C4C4C4" />
                            <stop offset="0.235" stopColor="#DEDEDE" />
                            <stop offset="0.4743" stopColor="#F0F0F0" />
                            <stop offset="0.7243" stopColor="#FBFBFB" />
                            <stop offset="1" stopColor="white" />
                        </linearGradient>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_650" x1="20.3077" x2="3.88671" y1="4.9369" y2="21.2296">
                            <stop stopColor="#C4C4C4" />
                            <stop offset="0.0022" stopColor="#C4C4C4" />
                            <stop offset="0.235" stopColor="#DEDEDE" />
                            <stop offset="0.4743" stopColor="#F0F0F0" />
                            <stop offset="0.7243" stopColor="#FBFBFB" />
                            <stop offset="1" stopColor="white" />
                        </linearGradient>
                        </defs>
                    </svg>
                </div>
            </div>
        </div>
      </motion.div>

      {/* List Icon (Group7) */}
       <motion.div
         animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 1.2 } }}
         className="absolute left-[90.1%] top-[82.4%] w-[27.89px] md:w-[60px] h-[27.89px] md:h-[60px] "
        >
            <div className="relative w-full h-full">
                <div 
                    className="absolute inset-0 opacity-25 rounded-full" 
                    style={{ backgroundImage: "linear-gradient(227.534deg, rgb(232, 121, 240) 6.6783%, rgb(90, 26, 95) 98.688%), linear-gradient(90deg, rgb(217, 217, 217) 0%, rgb(217, 217, 217) 100%)" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[31px] h-[21px] rotate-[18.19deg]">
                        <div className="opacity-25 relative size-full">
                            <svg className="block size-full" fill="none" viewBox="0 0 31.0418 20.5654">
                                <path d={svgPaths.p1487c700} fill="var(--fill-0, white)" />
                                <path d={svgPaths.p296d4b00} fill="var(--fill-0, white)" />
                                <path d={svgPaths.p19242f80} fill="var(--fill-0, white)" />
                                <path d={svgPaths.p235bcf00} fill="var(--fill-0, white)" />
                                <path d={svgPaths.pf3a1800} fill="var(--fill-0, white)" />
                                <path d={svgPaths.p8ff5700} fill="var(--fill-0, white)" />
                                <path d={svgPaths.p2f068f00} fill="var(--fill-0, white)" />
                                <path d={svgPaths.p3030a200} fill="var(--fill-0, white)" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
       </motion.div>

    </div>
  );
}
