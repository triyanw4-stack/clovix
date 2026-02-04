import { motion, AnimatePresence } from "motion/react";
import svgPaths from "../imports/svg-emjkafd0pj";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// --- Types ---
type FeatureKey = "capture" | "convert" | "repeat" | "found";

// --- Data ---
const FEATURES: { key: FeatureKey; title: string; description: string; iconPath: string }[] = [
    {
        key: "capture",
        title: "Capture every lead",
        description: "Never miss a lead again. See every call, text, website chat, and social message from one consolidated inbox.",
        iconPath: svgPaths.p32b4a600
    },
    {
        key: "convert",
        title: "Convert more leads",
        description: "Turn leads into customers automatically. Use AI-powered scheduling and follow-ups to book more appointments.",
        iconPath: svgPaths.p1f280500
    },
    {
        key: "repeat",
        title: "Drive repeat business",
        description: "Keep your customers coming back. Send automated review requests and promotional campaigns.",
        iconPath: svgPaths.p151dbf80 // Using the icon from p151dbf80 group
    },
    {
        key: "found",
        title: "Get found. Get chosen.",
        description: "Build a 5-star reputation that attracts more customers. Automatically request and manage reviews across all platforms.",
        iconPath: svgPaths.p3c18aa00
    }
];

// --- Sub-Components ---

// 1. Capture Every Lead Graphic (The Unified Inbox from Figma)
function CaptureGraphic() {
    return (
        <div className="relative w-[329px] md:w-[534px] h-[216px] md:h-[350px] flex flex-col items-center justify-center">
            {/* Main Window */}
            <div className="w-full bg-white rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] border border-[#f1f5f9] overflow-hidden">
                {/* Header */}
                <div className="h-[57px] w-full border-b border-[#f1f5f9] flex items-center justify-between px-4 bg-white">
                    <span className="font-bold text-[#314158] text-[16px]">Unified Inbox</span>
                    <div className="flex gap-1">
                        <div className="size-2 rounded-full bg-[#ff6467]" />
                        <div className="size-2 rounded-full bg-[#ffb900]" />
                        <div className="size-2 rounded-full bg-[#05df72]" />
                    </div>
                </div>

                {/* List Items */}
                <div className="flex flex-col">
                    {/* Item 1 */}
                    <div className="h-[73px] flex items-center px-4 gap-4 border-b border-[#f8fafc]">
                        <div className="size-[40px] rounded-full bg-[#ffedd4] flex items-center justify-center shrink-0">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d={svgPaths.p11ba7880} stroke="#F54900" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                                <path d={svgPaths.p3968b100} stroke="#F54900" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                        </div>
                        <div className="flex-1">
                             <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-[#1d293d] text-[14px]">Angela Cortez</span>
                                <span className="text-[#90a1b9] text-[10px]">2m</span>
                             </div>
                             <p className="text-[#62748e] text-[12px]">New Quote Request</p>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className="h-[73px] flex items-center px-4 gap-4 border-b border-[#f8fafc]">
                        <div className="size-[40px] rounded-full bg-[#dbeafe] flex items-center justify-center shrink-0">
                             <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d={svgPaths.p34d75000} stroke="#155DFC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                             </svg>
                        </div>
                        <div className="flex-1">
                             <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-[#1d293d] text-[14px]">Robert Fox</span>
                                <span className="text-[#90a1b9] text-[10px]">15m</span>
                             </div>
                             <p className="text-[#62748e] text-[12px]">Missed Call (2)</p>
                        </div>
                    </div>

                    {/* Item 3 */}
                    <div className="h-[73px] flex items-center px-4 gap-4 border-b border-[#f8fafc]">
                        <div className="size-[40px] rounded-full bg-[#e0e7ff] flex items-center justify-center shrink-0">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d={svgPaths.p690f500} stroke="#4F39F6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                        </div>
                        <div className="flex-1">
                             <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-[#1d293d] text-[14px]">Avery Blaine</span>
                                <span className="text-[#90a1b9] text-[10px]">1h</span>
                             </div>
                             <p className="text-[#62748e] text-[12px]">Is anyone available to chat?</p>
                        </div>
                    </div>

                     {/* Item 4 */}
                     <div className="h-[73px] flex items-center px-4 gap-4">
                        <div className="size-[40px] rounded-full bg-[#d0fae5] flex items-center justify-center shrink-0">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d={svgPaths.p2bbcbe00} stroke="#009966" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                        </div>
                        <div className="flex-1">
                             <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-[#1d293d] text-[14px]">Chandra Ng</span>
                                <span className="text-[#90a1b9] text-[10px]">3h</span>
                             </div>
                             <p className="text-[#62748e] text-[12px]">Looking for pricing on...</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// 2. Convert More Leads Graphic (Calendar / Scheduling)
function ConvertGraphic() {
    return (
        <div className="relative w-[534px] h-[350px] flex flex-col items-center justify-center">
             <div className="w-[380px] bg-white rounded-[24px] shadow-2xl border border-[#f1f5f9] p-6 relative overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex flex-col">
                        <span className="text-[#1d293d] font-bold text-[18px]">Appointment Set</span>
                        <span className="text-[#62748e] text-[12px]">AI Assistant just booked a call</span>
                    </div>
                    <div className="size-[40px] bg-[#d0fae5] rounded-full flex items-center justify-center">
                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6L9 17l-5-5" />
                         </svg>
                    </div>
                </div>

                <div className="bg-[#f8fafc] rounded-[16px] p-4 flex gap-4 items-center mb-4">
                    <div className="bg-white border border-[#e2e8f0] rounded-[12px] p-2 flex flex-col items-center w-[60px]">
                        <span className="text-[10px] text-[#90a1b9] font-semibold uppercase">FEB</span>
                        <span className="text-[20px] text-[#1d293d] font-bold">24</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[#1d293d] font-semibold text-[14px]">HVAC Consultation</span>
                        <span className="text-[#62748e] text-[12px]">10:00 AM - 11:00 AM</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="size-[32px] bg-[#5a1a5f] rounded-full flex items-center justify-center text-white text-[12px] font-bold">
                        AI
                    </div>
                    <div className="bg-[#f1f5f9] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] p-3 max-w-[240px]">
                        <p className="text-[#475569] text-[12px]">
                            Hi John! I've confirmed your appointment for Tuesday at 10 AM. We look forward to seeing you!
                        </p>
                    </div>
                </div>

                {/* Decorative floating elements */}
                <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-8 -top-8 size-[100px] bg-[#5a1a5f]/5 rounded-full blur-xl" 
                />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute -right-4 bottom-10 bg-white p-4 rounded-[16px] shadow-lg border border-[#e2e8f0] flex items-center gap-3"
            >
                <div className="size-3 bg-[#05df72] rounded-full" />
                <span className="text-[#1d293d] font-semibold text-[14px]">Pipeline Updated</span>
            </motion.div>
        </div>
    );
}

// 3. Drive Repeat Business Graphic (Marketing / Review Request)
function RepeatGraphic() {
    return (
        <div className="relative w-[534px] h-[350px] flex flex-col items-center justify-center">
             <div className="w-[420px] bg-white rounded-[24px] shadow-2xl border border-[#f1f5f9] p-6 relative">
                 {/* Header */}
                 <div className="flex items-center gap-3 mb-6">
                    <div className="size-[40px] bg-[#5a1a5f]/10 rounded-full flex items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a1a5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                            <path d="M22 12A10 10 0 0 0 12 2v10z" />
                        </svg>
                    </div>
                    <div>
                        <span className="block text-[#1d293d] font-bold text-[16px]">Campaign Performance</span>
                        <span className="block text-[#62748e] text-[12px]">Spring HVAC Checkup Promo</span>
                    </div>
                 </div>

                 {/* Stats Row */}
                 <div className="flex gap-4 mb-6">
                    <div className="flex-1 bg-[#f8fafc] rounded-[16px] p-4">
                        <span className="block text-[#62748e] text-[12px] mb-1">Sent</span>
                        <span className="block text-[#1d293d] text-[20px] font-bold">1,240</span>
                    </div>
                    <div className="flex-1 bg-[#f8fafc] rounded-[16px] p-4">
                        <span className="block text-[#62748e] text-[12px] mb-1">Opened</span>
                        <div className="flex items-end gap-2">
                             <span className="block text-[#1d293d] text-[20px] font-bold">85%</span>
                             <span className="text-[#05df72] text-[10px] font-bold mb-1">↑ 12%</span>
                        </div>
                    </div>
                 </div>

                 {/* Message Preview */}
                 <div className="border border-[#e2e8f0] rounded-[16px] p-3 flex gap-3 items-start opacity-80">
                    <div className="size-[32px] bg-[#dbeafe] rounded-full flex items-center justify-center shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                    </div>
                    <div>
                        <span className="block text-[#1d293d] font-semibold text-[12px]">Subject: Is your AC ready for summer?</span>
                        <span className="block text-[#62748e] text-[10px]">Get 20% off your annual maintenance if you book before...</span>
                    </div>
                 </div>
            </div>

            <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute -right-2 top-10 bg-[#0f172b] text-white p-3 rounded-[12px] shadow-lg text-[12px] font-medium"
            >
                Re-engaged 32 inactive clients
            </motion.div>
        </div>
    );
}

// 4. Get Found Graphic (5 Star Reviews)
function FoundGraphic() {
    return (
        <div className="relative w-[534px] h-[350px] flex flex-col items-center justify-center">
             {/* Google-like Review Card */}
             <div className="w-[400px] bg-white rounded-[16px] shadow-[0px_10px_40px_-10px_rgba(0,0,0,0.08)] border border-[#e2e8f0] p-6">
                <div className="flex items-center gap-3 mb-4">
                     <div className="size-[48px] bg-[#ffb900] rounded-full flex items-center justify-center text-white text-[20px] font-bold">
                        J
                     </div>
                     <div>
                        <span className="block text-[#1d293d] font-bold text-[16px]">James Peterson</span>
                        <span className="block text-[#62748e] text-[12px]">2 days ago</span>
                     </div>
                     <div className="ml-auto flex">
                        {[1,2,3,4,5].map(i => (
                             <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="none">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                        ))}
                     </div>
                </div>
                <p className="text-[#475569] text-[14px] leading-relaxed mb-4">
                    "Absolutely fantastic service! The team was professional, on time, and fixed our issue in no time. Highly recommended Clovix for anyone needing help!"
                </p>
                <div className="bg-[#f8fafc] rounded-[8px] p-3 flex gap-2 items-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                         <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                    </svg>
                    <span className="text-[#64748b] text-[12px] font-medium">Helpful (12)</span>
                </div>
             </div>

             {/* Aggregate Score Badge */}
             <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="absolute -left-6 bottom-16 bg-white rounded-[16px] shadow-xl border border-[#e2e8f0] p-4 flex items-center gap-4"
             >
                 <div className="flex flex-col items-center border-r border-[#e2e8f0] pr-4">
                     <span className="text-[28px] font-bold text-[#1d293d] leading-none">4.9</span>
                     <div className="flex gap-0.5 mt-1">
                        {[1,2,3,4,5].map(i => (
                             <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill="#fbbf24" stroke="none">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                        ))}
                     </div>
                 </div>
                 <div className="flex flex-col">
                     <span className="text-[14px] font-bold text-[#1d293d]">Excellent</span>
                     <span className="text-[#62748e] text-[12px]">Based on 420 reviews</span>
                 </div>
             </motion.div>
        </div>
    );
}

// --- Main Component ---
export function Solutions() {
    const [activeFeature, setActiveFeature] = useState<FeatureKey>("capture");

    const getGraphic = (key: FeatureKey) => {
        switch (key) {
            case "capture": return <CaptureGraphic />;
            case "convert": return <ConvertGraphic />;
            case "repeat": return <RepeatGraphic />;
            case "found": return <FoundGraphic />;
            default: return <CaptureGraphic />;
        }
    };

    return (
        <div className="relative w-full max-w-[1512px] mx-auto px-4 md:px-[120px] py-[56px] md:py-[96px] bg-white flex flex-col items-center gap-12">
            
            {/* Header */}
            <div className="flex flex-col items-center text-center gap-6 max-w-[630px]">
                <div className="px-4 py-2 rounded-full border border-[#ded1df] bg-transparent">
                    <span className="text-[#5a1a5f] font-medium text-[16px]">Clovix Intelligence</span>
                </div>
                <h2 className="text-[28px] md:text-[44px] leading-tight font-bold text-[#1f1f1f] tracking-[-0.88px]">
                    What Clovix Can Do For You.
                </h2>
                <p className="text-[#6d6d6d] text-[16px] leading-relaxed">
                    Built to talk to more leads, set more appointments, and follow up for your business with zero oversight required.
                </p>
            </div>

            {/* Content Area */}
            <div className="flex flex-col md:flex-row gap-[48px] w-full items-start">
                
                {/* Left: Graphic Area */}
                <div className="hidden md:flex w-full md:w-[676px] h-[500px] bg-[#f8fafc] rounded-[40px] border border-[#f1f5f9] relative overflow-hidden items-center justify-center shrink-0">
                    
                    {/* Background Blobs (Recreated from Figma Group1) */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-[20px] left-[-40px] w-[400px] h-[375px] bg-[#916694] opacity-[0.17] blur-[62px] rounded-full" />
                        <div className="absolute bottom-[-100px] right-[-100px] w-[1126px] h-[1090px] bg-[#FFD700] opacity-[0.08] blur-[180px] rounded-full" />
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFeature}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="relative z-10"
                        >
                            {getGraphic(activeFeature)}
                        </motion.div>
                    </AnimatePresence>

                </div>

                {/* Right: Feature List (Accordion-ish) */}
                <div className="flex flex-col flex-1 gap-4">
                    <motion.div layout className="flex flex-col gap-4">
                    {FEATURES.map((feature) => {
                        const isActive = activeFeature === feature.key;
                        
                        return (
                            <motion.div 
                                layout
                                key={feature.key}
                                onClick={() => setActiveFeature(feature.key)}
                                className={`
                                    w-full rounded-[24px] cursor-pointer overflow-hidden relative z-0
                                    ${isActive ? 'bg-[#fdfbfe]' : 'bg-transparent hover:bg-[#f8fafc]'}
                                `}
                                initial={false}
                            >
                                <motion.div layout className={`p-6 ${isActive ? '' : ''}`}>
                                    <div className="flex items-center justify-between w-full">
                                        <div className="flex items-center gap-4">
                                            <div className={`size-[48px] rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-[#f6f2f7]' : 'bg-[#f6f2f7]'}`}>
                                                {/* Icons */}
                                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                                                     <path 
                                                        d={feature.iconPath} 
                                                        stroke={isActive ? "#5A1A5F" : "#AC8CAF"} 
                                                        strokeWidth="1.8" 
                                                        strokeLinecap="round" 
                                                        strokeLinejoin="round" 
                                                     />
                                                </svg>
                                            </div>
                                            <span className={`text-[16px] md:text-[24px] font-semibold ${isActive ? 'text-[#1f1f1f]' : 'text-[#6d6d6d]'}`}>
                                                {feature.title}
                                            </span>
                                        </div>
                                        <div className="text-[#5a1a5f]">
                                            {isActive ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                                        </div>
                                    </div>
                                    
                                    <AnimatePresence mode="wait">
                                        {isActive && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="mt-4 pl-0 md:pl-[64px] text-[#6d6d6d] text-[14px] leading-relaxed max-w-full md:max-w-[360px]">
                                                    {feature.description}
                                                </p>
                                                
                                                {/* Mobile Graphic Inside Dropdown */}
                                                <div className={`md:hidden w-full mt-6 flex justify-center relative overflow-hidden ${feature.key === 'capture' ? 'h-auto pb-4' : 'h-[240px]'}`}>
                                                    {feature.key === 'capture' ? (
                                                        <div className="w-full flex justify-center scale-95 origin-top">
                                                             {getGraphic(feature.key)}
                                                        </div>
                                                    ) : (
                                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 scale-[0.6] origin-top w-[534px]">
                                                             {getGraphic(feature.key)}
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                    </motion.div>
                </div>

            </div>
        </div>
    );
}
