import React from "react";
import { motion } from "motion/react";
import svgPaths from "../imports/svg-ox2wfmtrnq";
import img15 from "figma:asset/929ea30419c72d4d3ce83c0c80398e58155fb112.png";
import imgContainer from "figma:asset/1775404ec29a90ebe3c8b0989de9e741b26ce368.png";

// --- Graphic 1: Smart Automation ---

function GroupGreen() {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg className="block size-full" fill="none" viewBox="0 0 16 16">
        <path d={svgPaths.p1aeb3400} fill="url(#paint0_linear_1_1696)" />
        <path d={svgPaths.p139ce700} fill="white" />
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1696" x1="2.34313" x2="13.6568" y1="13.6569" y2="2.34313">
            <stop stopColor="#509C1C" />
            <stop offset="1" stopColor="#BEF42A" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function GroupPurple() {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg className="block size-full" fill="none" viewBox="0 0 16 16">
        <g>
            <path d={svgPaths.p30769300} fill="url(#paint0_linear_1_1677)" />
            <path d={svgPaths.p30769300} fill="url(#paint1_linear_1_1677)" />
        </g>
        <path d={svgPaths.p2bb61900} fill="white" />
        <path d={svgPaths.p6777a00} fill="white" />
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1677" x1="2.34313" x2="13.6568" y1="13.6568" y2="2.34311">
            <stop stopColor="#509C1C" />
            <stop offset="1" stopColor="#BEF42A" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_1677" x1="15.9231" x2="0.580038" y1="2.152" y2="16.1946">
            <stop stopColor="#E879F0" />
            <stop offset="1" stopColor="#5A1A5F" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function GroupBlue() {
  return (
    <div className="h-[16px] relative shrink-0 w-[19.094px]">
      <svg className="block size-full" fill="none" viewBox="0 0 19.0942 16">
        <g>
            <path d={svgPaths.p3054f500} fill="#65B1F8" />
            <path d={svgPaths.p3054f500} fill="url(#paint0_linear_1_1673)" />
        </g>
        <path clipRule="evenodd" d={svgPaths.p15e8d4f0} fill="url(#paint1_linear_1_1673)" fillRule="evenodd" />
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1673" x1="8.46366" x2="17.5391" y1="14.1195" y2="5.31698">
            <stop stopColor="#4483BE" />
            <stop offset="1" stopColor="#96CCFF" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_1673" x1="2.3336" x2="12.6285" y1="12.4736" y2="1.2479">
            <stop stopColor="#00399A" />
            <stop offset="1" stopColor="#367BF1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Graphic1() {
  return (
    <div className="bg-[#f8fafc] h-[288px] overflow-hidden relative rounded-[16px] shrink-0 w-full max-w-[366px] mx-auto border border-white/50">
      
      {/* Top Right Line */}
      <div className="absolute flex items-center justify-center left-[214px] size-[54px] top-[58.23px]">
        <div className="flex-none rotate-135">
          <div className="h-0 relative w-[76.368px]">
            <div className="absolute inset-[-2px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76.3675 2">
                <line stroke="#AC8CAF" strokeWidth="2" x2="76.3675" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Top Left Line */}
      <div className="absolute flex items-center justify-center left-[99px] size-[54px] top-[58.23px]">
        <div className="-scale-y-100 flex-none rotate-45">
          <div className="h-0 relative w-[76.368px]">
            <div className="absolute inset-[-2px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76.3675 2">
                <line stroke="#AC8CAF" strokeWidth="2" x2="76.3675" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Top Right Dot */}
      <div className="absolute left-[259px] size-[6px] top-[62.5px] rounded-full bg-[#5A1A5F]" />

      {/* Bottom Line */}
      <div className="absolute flex h-[47px] items-center justify-center left-[183px] top-[186px] w-0">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[47px]">
            <div className="absolute inset-[-2px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47 2">
                <line stroke="#AC8CAF" strokeWidth="2" x2="47" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Top Left Icon (Green) */}
      <div className="absolute bg-white flex items-center left-[60px] p-[7px] rounded-[14px] top-[20px]">
        <div aria-hidden="true" className="absolute border-[#f6f6f6] border border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_20px_25px_0px_rgba(107,12,114,0.11)]" />
        <div className="bg-[#eef5e9] flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[34px]">
          <GroupGreen />
        </div>
      </div>

      {/* Top Right Icon (Purple) */}
      <div className="absolute bg-white flex items-center left-[258px] p-[7px] rounded-[14px] top-[20px]">
        <div aria-hidden="true" className="absolute border-[#f6f6f6] border border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_20px_25px_0px_rgba(107,12,114,0.11)]" />
        <div className="bg-[#f9f2fa] flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[34px]">
          <GroupPurple />
        </div>
      </div>

      {/* Bottom Icon (Blue) */}
      <div className="absolute bg-white flex items-center left-[160px] p-[7px] rounded-[14px] top-[226px]">
        <div aria-hidden="true" className="absolute border-[#f6f6f6] border border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_20px_25px_0px_rgba(107,12,114,0.11)]" />
        <div className="bg-[#ecf0fd] flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[34px]">
          <GroupBlue />
        </div>
      </div>

      {/* Center Image */}
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white flex items-center justify-center left-1/2 p-[1px] rounded-[16px] size-[96px] top-1/2">
        <div aria-hidden="true" className="absolute border-[#f6f6f6] border border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_20px_25px_0px_rgba(107,12,114,0.11)]" />
        <div className="h-[66.5px] relative shadow-[0px_4px_12.6px_0px_rgba(75,22,79,0.28)] shrink-0 w-[52.6px] overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[461%] left-[-519%] max-w-none top-[-188%] w-[1034%]" src={img15} />
          </div>
        </div>
      </div>

      {/* Bottom Dot */}
      <div className="absolute left-[181px] size-[6px] top-[207px] rounded-full bg-[#5A1A5F]" />
    </div>
  );
}

// --- Graphic 2: Analyze for the Sale ---

export function Graphic2() {
  return (
    <div className="bg-[#faf5ff]/30 h-[288px] overflow-hidden relative rounded-[28px] shrink-0 w-full max-w-[366px] mx-auto border border-white/50">
        
      {/* Background Overlay */}
      <div className="absolute h-[288px] left-0 opacity-50 top-0 w-full pointer-events-none mix-blend-multiply" />

      {/* Main Card */}
      <div className="absolute bg-white border-[#f3e8ff] border-[0.667px] border-solid h-[142px] left-[87.33px] rounded-[14px] shadow-[0px_8px_30px_0px_rgba(0,0,0,0.04)] top-[73px] w-[192px]">
        {/* Header */}
        <div className="absolute flex gap-[8px] h-[40.667px] items-center left-[16px] pb-[0.667px] top-[16px] w-[158.667px]">
          <div aria-hidden="true" className="absolute border-[#f8fafc] border-b-[0.667px] border-solid inset-0 pointer-events-none" />
          {/* Icon Circle */}
          <div className="bg-[#f1f5f9] relative rounded-full shrink-0 size-[32px] flex items-center justify-center">
             <div className="relative shrink-0 size-[14px]">
                <svg className="block size-full" fill="none" viewBox="0 0 14 14">
                    <path d={svgPaths.pd1f0180} stroke="#90A1B9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d={svgPaths.p1c197ec0} stroke="#90A1B9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d="M5.83333 5.25H4.66667" stroke="#90A1B9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d="M9.33333 7.58333H4.66667" stroke="#90A1B9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d="M9.33333 9.91667H4.66667" stroke="#90A1B9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                </svg>
             </div>
          </div>
          {/* Skeleton Lines */}
          <div className="h-[18px] relative shrink-0 w-[64px]">
             <div className="absolute bg-[#e2e8f0] h-[8px] left-0 rounded-full top-0 w-[64px]" />
             <div className="absolute bg-[#f1f5f9] h-[6px] left-0 rounded-full top-[12px] w-[40px]" />
          </div>
        </div>

        {/* Body Lines */}
        <div className="absolute h-[40px] left-[16px] top-[72.67px] w-[158.667px] flex flex-col gap-2">
           <div className="bg-[#f1f5f9] h-[8px] rounded-full w-[158.667px]" />
           <div className="bg-[#f1f5f9] h-[8px] rounded-full w-[119px]" />
           <div className="bg-[#f1f5f9] h-[8px] rounded-full w-[132.219px]" />
        </div>
      </div>

      {/* Floating Badge 1: Urgency */}
      <motion.div 
         animate={{ y: [0, -5, 0] }}
         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
         className="absolute bg-white flex gap-[8px] h-[48px] items-center left-[280px] pl-[12.6px] pr-[0.6px] py-[0.6px] rounded-[10px] top-[43px] w-[102px] z-10"
      >
        <div aria-hidden="true" className="absolute border-[#ffe2e2] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" />
        <div className="bg-[#ff6467] opacity-90 rounded-full shrink-0 size-[8px]" />
        <div className="h-[31px] relative shrink-0 w-[60.6px] flex flex-col justify-center">
             <p className="font-bold uppercase text-[#90a1b9] text-[10px] leading-[1.2]">Urgency</p>
             <p className="font-bold text-[#314158] text-[12px] leading-[1.2]">Immediate</p>
        </div>
      </motion.div>

      {/* Floating Badge 2: Priority */}
      <motion.div 
         animate={{ y: [0, 5, 0] }}
         transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
         className="absolute bg-white flex gap-[8px] h-[48px] items-center left-[-8px] pl-[12.6px] pr-[0.6px] py-[0.6px] rounded-[10px] top-[180px] w-[119px] z-10"
      >
        <div aria-hidden="true" className="absolute border-[#d0fae5] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" />
        <div className="bg-[#d0fae5] relative rounded-[4px] shrink-0 size-[20px] flex items-center justify-center">
            <div className="size-[12px] relative">
                 <svg className="block size-full" fill="none" viewBox="0 0 11 11">
                    <path d={svgPaths.p21f66380} stroke="#009966" strokeLinecap="round" strokeLinejoin="round" />
                    <svg viewBox="0 0 1.5 1.5" x="3" y="7" width="4" height="4">
                        <path d={svgPaths.p39518700} fill="#009966" stroke="#009966" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                 </svg>
            </div>
        </div>
        <div className="h-[31px] relative shrink-0 w-[66px] flex flex-col justify-center">
             <p className="font-bold uppercase text-[#90a1b9] text-[10px] leading-[1.2]">Priority</p>
             <p className="font-bold text-[#314158] text-[12px] leading-[1.2]">Roof Repair</p>
        </div>
      </motion.div>
    </div>
  );
}

// --- Graphic 3: Guide Your Sales Rep ---

export function Graphic3() {
  return (
    <div className="bg-[#ecfdf5]/30 h-[288px] overflow-hidden relative rounded-[16px] shrink-0 w-full max-w-[366px] mx-auto border border-white/50">
      
      {/* Background Image with Blur */}
      <div className="absolute inset-0 opacity-10 blur-[8px] pointer-events-none">
         <img src={imgContainer} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Top Header: Live Call */}
      <div className="absolute flex h-[24px] items-center justify-between left-0 px-[24px] top-[16px] w-full z-10">
         <div className="bg-white/80 backdrop-blur-sm rounded-full shadow-sm flex gap-[6px] items-center px-[7px] py-[4px] border border-white/50">
            <div className="bg-[#5a1a5f] rounded-full shrink-0 size-[6px]" />
            <p className="font-semibold text-[#5a1a5f] text-[12px] leading-none">Live Call</p>
         </div>
         <p className="font-semibold text-[#90a1b9] text-[12px] leading-none">02:14</p>
      </div>

      {/* Main Suggested Action Card */}
      <div className="absolute bg-white flex flex-col h-[140px] items-start justify-between p-[16px] relative rounded-[14px] shrink-0 w-[335px] left-[16px] top-[132px] z-20">
         <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_10px_30px_0px_rgba(172,15,184,0.22)]" />
         
         {/* Card Header */}
         <div className="flex gap-[8px] h-[20px] items-center w-full">
            <div className="bg-[#5a1a5f] relative rounded-[8px] shrink-0 size-[20px] flex items-center justify-center">
                <div className="size-[10px]">
                    <svg className="block size-full" fill="none" viewBox="0 0 10 10">
                        <path d={svgPaths.p19135900} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.83" />
                        <path d="M8.33333 1.25V2.91667" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.83" />
                        <path d="M9.16667 2.08333H7.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.83" />
                        <path d="M1.66667 7.08333V7.91667" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.83" />
                        <path d="M2.08333 7.5H1.25" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.83" />
                    </svg>
                </div>
            </div>
            <p className="font-medium text-[#314158] text-[12px]">Suggested Action</p>
         </div>

         {/* Content Text */}
         <p className="font-normal text-[#6d6d6d] text-[12px] w-full leading-normal">
            Client mentioned price sensitivity . Offer the standard maintenance package.
         </p>

         {/* Buttons */}
         <div className="h-[31px] relative shrink-0 w-full flex gap-2">
            <div className="bg-[#5a1a5f] flex-1 h-[31px] rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-[#4a154e] transition-colors">
                <p className="font-bold text-[10px] text-white">Send Quote</p>
            </div>
            <div className="bg-[#f1f5f9] h-[31px] rounded-[10px] px-3 flex items-center justify-center cursor-pointer hover:bg-[#e2e8f0] transition-colors">
                <p className="font-bold text-[#45556c] text-[10px]">Edit</p>
            </div>
         </div>
      </div>

      {/* Cursor */}
      <motion.div 
         initial={{ opacity: 0, x: 20, y: 20 }}
         whileInView={{ opacity: 1, x: 0, y: 0 }}
         transition={{ delay: 0.5, duration: 0.5 }}
         className="absolute left-[300px] top-[117px] opacity-90 z-30"
      >
         <div className="size-[16px] drop-shadow-md">
            <svg className="block size-full" fill="none" viewBox="0 0 9 12">
               <path d={svgPaths.p31a608f0} fill="#0F172B" />
               <path d={svgPaths.p31a608f0} stroke="white" strokeWidth="1" />
            </svg>
         </div>
      </motion.div>
    </div>
  );
}
