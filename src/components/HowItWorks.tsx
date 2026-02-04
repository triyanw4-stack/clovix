import { motion } from "motion/react";
import { Graphic1, Graphic2, Graphic3 } from "./HowItWorksGraphics";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: "spring",
      stiffness: 50,
      damping: 20
    } 
  }
};

// --- Main Component ---

export function HowItWorks() {
  return (
    <div className="relative w-full max-w-[1512px] mx-auto px-4 md:px-[120px] py-[56px] md:py-[96px] bg-white flex flex-col items-center gap-[32px] overflow-visible">
      
      {/* Background Blobs (Recreated based on Group 2) */}
      <div className="absolute left-[-300px] top-[-22px] w-[2165px] h-[1466px] pointer-events-none z-0 overflow-visible opacity-50">
           <div className="absolute w-[600px] h-[500px] bg-[#916694] opacity-[0.09] blur-[100px] left-[500px] top-[400px] rounded-full" />
           <div className="absolute w-[760px] h-[760px] bg-[#ffd700] opacity-[0.04] blur-[100px] left-[1400px] top-[700px] rounded-full" />
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-[630px]">
         <div className="px-4 py-2 rounded-full border border-[#ded1df] bg-white/50 backdrop-blur-sm">
             <span className="text-[#5a1a5f] font-medium text-[16px]">How It Works</span>
         </div>
         <h2 className="text-[28px] md:text-[44px] leading-tight font-bold text-[#1f1f1f] tracking-[-0.88px]">
            AI-Powered Sales Optimization, Simplified
         </h2>
         <p className="text-[#6d6d6d] text-[16px] leading-relaxed">
            Clovix transforms the way your team handles leads, follows up, and closes deals all through seamless automation and intelligent insights.
         </p>
      </div>

      {/* Cards Container */}
      <motion.div 
        className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-3 gap-[32px] md:gap-[48px]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", amount: 0.2 }}
      >
          
          {/* Card 1 */}
          <StepCard 
            graphic={<Graphic1 />}
            step="01"
            title="Smart Automation"
            description="Automate follow-up emails, task creation, and lead status updates based on conversation intent."
          />

          {/* Card 2 */}
          <StepCard 
            graphic={<Graphic2 />}
            step="02"
            title="Analyze for the Sale"
            description="Our AI scans the raw conversation in real-time, pulling out the data points that actually matter for the sale."
          />

           {/* Card 3 */}
           <StepCard 
            graphic={<Graphic3 />}
            step="03"
            title="Guide Your Sales Rep"
            description="Your reps see exactly what to say next. Objections are handled instantly, and quotes are generated with one click."
          />

      </motion.div>

    </div>
  );
}

function StepCard({ graphic, step, title, description }: { graphic: React.ReactNode, step: string, title: string, description: string }) {
    return (
        <motion.div 
            variants={cardVariants}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-[#fdfdfd] relative rounded-[24px] p-2 overflow-hidden shadow-[0px_16px_48px_-16px_rgba(90,26,95,0.16)] group"
        >
             {/* Border Gradient Simulation */}
             <div className="absolute inset-0 border border-[#f6f6f6] rounded-[24px] pointer-events-none z-20" />
             
             <div className="flex flex-col gap-6 w-full h-full">
                {/* Graphic Area */}
                <div className="shrink-0 w-full">
                    {graphic}
                </div>

                {/* Content Area */}
                <div className="px-4 pb-6 flex flex-col gap-4">
                    <div className="flex items-end justify-between w-full">
                        <h3 className="text-[#1f1f1f] font-semibold text-[24px] leading-tight">{title}</h3>
                        <div className="bg-[#f6f2f7] px-4 py-2 rounded-[16px] shrink-0">
                            <span className="text-[#5a1a5f] font-semibold text-[12px]">Step {step}</span>
                        </div>
                    </div>
                    <p className="text-[#6d6d6d] text-[16px] leading-normal">
                        {description}
                    </p>
                </div>
             </div>
        </motion.div>
    );
}
