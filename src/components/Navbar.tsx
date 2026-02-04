import { useState, useEffect } from "react";
import logoImg from "figma:asset/f0a7e0ce69da094c6b9c9ccf9e10a3e0f874cff7.png";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  const scrollToOutcome = () => {
    setIsOpen(false);
    document.getElementById('outcome')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 border-b border-gray-100/50 transition-all duration-300 ${
      isOpen ? "bg-white" : "bg-white/80 backdrop-blur-md"
    }`}>
      <div className="flex items-center justify-between px-4 md:px-6 py-4 max-w-full mx-auto relative z-50">
        <a href="#" onClick={scrollToTop} className="block shrink-0">
          <img src={logoImg} alt="Clovix Logo" className="h-8 w-auto object-contain" />
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" onClick={scrollToTop} className="hover:text-[#5A1A5F] transition-colors">Home</a>
          <a href="#the-problem" className="hover:text-[#5A1A5F] transition-colors">The Problem</a>
          <a href="#solutions" className="hover:text-[#5A1A5F] transition-colors">Solutions</a>
          <a href="#how-it-works" className="hover:text-[#5A1A5F] transition-colors">How it Works</a>
        </div>
        
        <div className="flex items-center gap-4">
            <button 
              onClick={scrollToOutcome}
              className="hidden md:block bg-[#5A1A5F] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#45124a] transition-colors cursor-pointer"
            >
            Join Waitlist
            </button>

            {/* Mobile Menu Toggle */}
            <button 
                type="button"
                className="md:hidden text-gray-600 hover:text-[#5A1A5F] transition-colors z-50 relative p-2 -mr-2"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsOpen(!isOpen);
                }}
                aria-label="Toggle menu"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Right Slide-In) */}
      <AnimatePresence>
        {isOpen && (
            <motion.div 
                key="mobile-menu"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
                className="fixed inset-0 h-[100dvh] w-full bg-white z-40 flex flex-col pt-24 md:hidden overflow-y-auto"
            >
                <div className="flex flex-col text-center">
                    <a href="#" onClick={scrollToTop} className="text-gray-600 hover:text-[#5A1A5F] text-xl font-medium py-4 px-4 border-b border-gray-100 block w-full">Home</a>
                    <a href="#the-problem" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-[#5A1A5F] text-xl font-medium py-4 px-4 border-b border-gray-100 block w-full">The Problem</a>
                    <a href="#solutions" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-[#5A1A5F] text-xl font-medium py-4 px-4 border-b border-gray-100 block w-full">Solutions</a>
                    <a href="#how-it-works" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-[#5A1A5F] text-xl font-medium py-4 px-4 border-b border-gray-100 block w-full">How it Works</a>
                    <div className="p-4 w-full mt-2">
                      <button 
                        onClick={scrollToOutcome}
                        className="bg-[#5A1A5F] text-white px-5 py-4 rounded-full text-lg font-medium w-full shadow-lg"
                      >
                          Join Waitlist
                      </button>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

