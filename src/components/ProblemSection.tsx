import { motion } from "motion/react";
import svgPaths from "../imports/svg-27s2gu602x";
import { useEffect, useState } from "react";

// Cancel Circle Icon Component
function CancelCircle() {
  return (
    <div className="relative shrink-0 size-[28px]">
      <svg
        className="block size-full"
        fill="none"
        viewBox="0 0 28 28"
      >
        <path d={svgPaths.p165fc500} fill="#A81114" />
      </svg>
    </div>
  );
}

// Typing animation component for table cells
const TypingText = ({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) => {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            duration: 0.1,
            delay: delay + index * 0.05,
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

export function ProblemSection() {
  return (
    <div className="relative w-full max-w-[1512px] mx-auto px-4 md:px-[120px] py-[56px] md:py-[96px] flex flex-col md:flex-row gap-12 md:gap-[148px] items-center justify-between">
      {/* Background Blobs - Recreated from Frame113 Group 9 */}
      <div className="absolute left-[-250px] top-[405px] w-[2013px] h-[401px] pointer-events-none z-0 hidden md:block">
        {/* Simplified background blobs for performance */}
        <div className="absolute top-0 left-[400px] w-[400px] h-[400px] bg-[#916694] opacity-[0.08] blur-[100px] rounded-full" />
        <div className="absolute top-0 right-[200px] w-[340px] h-[340px] bg-[#FFD700] opacity-[0.025] blur-[100px] rounded-full" />
      </div>

      {/* Left Column: Text Content */}
      <div className="relative z-10 flex flex-col gap-12 items-start w-full md:w-1/2">
        <div className="flex flex-col gap-6 items-start">
          <div className="px-4 py-2 rounded-full border border-[#ded1df] bg-transparent">
            <span className="text-[#5a1a5f] font-medium text-[16px]">
              The Problem
            </span>
          </div>

          <div className="flex flex-col gap-6 w-full">
            <h2 className="text-[28px] md:text-[44px] leading-tight font-bold text-[#1f1f1f] tracking-[-0.88px]">
              This is what actually happens <br />
              after the phone rings.
            </h2>
            <p className="text-[#6d6d6d] text-[16px] leading-relaxed">
              Without a system, valuable lead data lives in
              scattered spreadsheets, mental reminders, and
              forgotten text messages.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 w-full">
          {[
            "Manual data entry errors everywhere.",
            "Next call starts with: 'Can you remind me...?'",
            "Follow-ups depend entirely on memory",
            "Good leads slowly go cold.",
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4 items-center"
            >
              <CancelCircle />
              <span className="text-[#6d6d6d] text-[14px] md:text-[16px]">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Column: Spreadsheet Graphic */}
      <div className="relative z-10 w-full md:w-[576px] h-[450px] md:h-[280px] flex flex-col justify-center scale-[0.9] md:scale-100 origin-top md:origin-center m-[0px]">
        {/* Spreadsheet Container */}
        <div className="relative w-full bg-white rounded-[16.67px] shadow-[0px_20px_25px_-5px_rgba(107,12,114,0.11)] overflow-hidden border border-white">
          {/* Header Bar */}
          <div className="bg-[#5a1a5f] h-[36px] flex items-center px-4 gap-4">
            <div className="size-[13px] rounded-full bg-white/20" />
            <span className="text-white text-[12.5px] font-semibold">
              Leads_Master_v2_FINAL.xlsx
            </span>
          </div>

          {/* Table Header */}
          <div className="flex bg-[#fdfdfd] h-[48px] border-b border-[#e2e8f0]">
            <div className="w-[47px] flex items-center justify-center border-r border-[#e2e8f0]">
              <span className="text-[#414141] text-[12.5px] font-semibold">
                #
              </span>
            </div>
            {["Name", "Status", "Notes"].map((head, i) => (
              <div
                key={i}
                className="flex-1 flex items-center justify-center border-r border-[#e2e8f0] last:border-r-0"
              >
                <span className="text-[#414141] text-[12.5px] font-semibold">
                  {head}
                </span>
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="flex flex-col bg-white">
            {/* Row 1 */}
            <div className="flex h-[52px] border-b border-[#e2e8f0]">
              <div className="w-[47px] flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  1
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  <TypingText text="Smith, J" delay={0.2} />
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#00a63e] text-[12.5px] font-semibold">
                  <TypingText text="Closed" delay={0.5} />
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  <TypingText
                    text="Install complete"
                    delay={0.8}
                  />
                </span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex h-[52px] border-b border-[#e2e8f0] bg-[#fffcff]">
              <div className="w-[47px] flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  2
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  <TypingText text="Doe, M" delay={1.2} />
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#fb2c36] text-[12.5px] font-semibold">
                  <TypingText text="???" delay={1.5} />
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <span className="text-[#ff6467] text-[12.5px] font-semibold">
                  <TypingText
                    text="Forgot to callback"
                    delay={1.8}
                  />
                </span>
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex h-[52px] border-b border-[#e2e8f0]">
              <div className="w-[47px] flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  3
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  <TypingText text="HVAC Co" delay={2.2} />
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#aa8f00] text-[12.5px] font-semibold">
                  <TypingText text="Pending" delay={2.5} />
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  <TypingText
                    text="Needs quote sent"
                    delay={2.8}
                  />
                </span>
              </div>
            </div>

            {/* Row 4 */}
            <div className="flex h-[52px] bg-[#fffcff]">
              <div className="w-[47px] flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  4
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px]">
                  <TypingText text="Unknown" delay={3.2} />
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center border-r border-[#e2e8f0]">
                <span className="text-[#6d6d6d] text-[12.5px] font-semibold">
                  --
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <span className="text-[#ff6467] text-[12.5px] font-semibold">
                  <TypingText
                    text="Data corrupted"
                    delay={3.5}
                  />
                </span>
              </div>
            </div>
          </div>

          {/* Empty space filler */}
        </div>

        {/* Missed Call Notification Overlay */}
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 20 }}
          whileInView={{ scale: 1, opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
            delay: 2,
          }}
          className="absolute -right-4 bottom-[20%] w-[280px] bg-[#120513] rounded-[16px] p-[18px] border border-[#314158] shadow-2xl"
        >
          <div className="border-b border-[#314158]/50 pb-3 mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-[22px] h-[22px] rounded-full bg-[#fb2c36]/20 flex items-center justify-center">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 11 11"
                  fill="none"
                >
                  <path
                    d={svgPaths.p2015a00}
                    stroke="#FB2C36"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={svgPaths.p33783340}
                    stroke="#FB2C36"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-[#cad5e2] text-[12px]">
                Missed Calls
              </span>
            </div>
            <span className="text-[#62748e] text-[10px]">
              now
            </span>
          </div>

          <div className="flex gap-3 items-start">
            <div className="size-[34px] rounded-full bg-[#314158] flex items-center justify-center shrink-0">
              <span className="text-white text-[12px]">JD</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-[14px]">
                John Doe
              </span>
              <span className="text-[#ff6467] text-[12px]">
                3 missed calls (Urgent)
              </span>
            </div>
          </div>

          <div className="mt-3 bg-[#1d293d]/50 p-2 rounded-[4px]">
            <p className="text-[#90a1b9] text-[12px] italic">
              "Hey, are you guys still coming? I've been waiting
              for 2 hours..."
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}