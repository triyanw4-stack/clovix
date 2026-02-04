import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

export function OutcomeSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    if (!email.includes("@")) {
        toast.error("Please enter a valid email address");
        return;
    }
    
    // Simulate API call
    toast.success("Successfully joined the waitlist!");
    setEmail("");
  };

  return (
    <section className="bg-[#fdfdfd] w-full px-4 md:px-[120px] py-[56px] md:py-[96px] flex justify-center">
      <div className="relative w-full max-w-[1272px] bg-white rounded-[32px] overflow-hidden shadow-[0px_16px_48px_-16px_rgba(90,26,95,0.16)] border border-[#f6f6f6]">
        
        {/* Background Blobs */}
        <div className="absolute inset-0 pointer-events-none z-0">
             {/* Purple Blob */}
             <div className="absolute -left-[10%] -top-[30%] w-[60%] h-[80%] bg-[#916694] opacity-[0.17] blur-[125px] rounded-full" />
             {/* Yellow Blob */}
             <div className="absolute -right-[10%] -bottom-[30%] w-[60%] h-[80%] bg-[#FFD700] opacity-[0.08] blur-[180px] rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center py-[64px] px-6 md:px-[64px] gap-[48px]">
          
          {/* Header Content */}
          <div className="flex flex-col items-center gap-6 w-full max-w-[800px] text-center">
            {/* Badge */}
            <div className="px-4 py-2 rounded-full border border-[#ded1df] bg-white/50 backdrop-blur-sm">
                <span className="text-[#5a1a5f] font-medium text-[16px]">The Outcome</span>
            </div>
            
            {/* Title & Description */}
            <div className="flex flex-col gap-4">
                <h2 className="text-[32px] md:text-[44px] leading-tight font-bold text-[#1f1f1f] tracking-[-0.88px]">
                    Total Clarity. Zero Guesswork.
                </h2>
                <p className="text-[#6d6d6d] text-[16px] md:text-[18px] leading-relaxed">
                    Imagine if your sales team knew exactly what the customer wanted before they even said "hello." That's the power of Clovix.
                </p>
            </div>

            {/* Features List */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-2">
                <FeatureItem text="Instant Call Summaries" />
                <FeatureItem text="Sentiment & Urgency Analysis" />
                <FeatureItem text="Automated CRM Entry" />
                <FeatureItem text="Next Best Action Recommendation" />
            </div>
          </div>

          {/* CTA Input Field */}
          <div className="w-full max-w-[684px] relative">
             <div className="bg-[#fdfdfd] rounded-[24px] md:rounded-full p-2 border border-[#e9eaeb] shadow-sm flex flex-col md:flex-row items-stretch md:items-center pl-2 md:pl-6 pr-2 py-2 gap-2 md:gap-0">
                 <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    placeholder="Enter your work email"
                    className="w-full md:flex-1 bg-transparent border-none outline-none text-[#1f1f1f] placeholder:text-[#9a9a9a] text-[16px] h-[48px] md:h-auto pl-4 md:pl-0"
                 />
                 <button 
                    onClick={handleSubmit}
                    className="w-full md:w-auto bg-[#5a1a5f] hover:bg-[#4a154e] text-white font-semibold text-[14px] px-6 py-3 rounded-full transition-colors shadow-sm cursor-pointer"
                 >
                    Join Waitlist
                 </button>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function FeatureItem({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3">
             <div className="size-[24px] shrink-0 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M4.25 13.5L8.75 18L19.75 6" stroke="#5A1A5F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
             </div>
             <span className="text-[#6d6d6d] text-[14px] md:text-[16px] font-normal">{text}</span>
        </div>
    );
}
