import { BackgroundGrid } from "./components/BackgroundGrid";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProblemSection } from "./components/ProblemSection";
import { CostSection } from "./components/CostSection";
import { Solutions } from "./components/Solutions";
import { HowItWorks } from "./components/HowItWorks";
import { OutcomeSection } from "./components/OutcomeSection";
import { Footer } from "./components/Footer";
import { SectionWrapper } from "./components/SectionWrapper";
import { Toaster } from "sonner@2.0.3";

export default function App() {
  return (
    <div className="relative min-h-screen bg-white font-sans overflow-x-hidden">
      <Toaster position="top-center" richColors />
      <BackgroundGrid />
      <Navbar />
      
      <SectionWrapper id="home">
        <Hero />
      </SectionWrapper>
      
      <SectionWrapper id="the-problem">
        <ProblemSection />
      </SectionWrapper>
      
      <SectionWrapper>
        <CostSection />
      </SectionWrapper>
      
      <SectionWrapper id="solutions">
        <Solutions />
      </SectionWrapper>
      
      <SectionWrapper id="how-it-works">
        <HowItWorks />
      </SectionWrapper>
      
      <SectionWrapper id="outcome">
        <OutcomeSection />
      </SectionWrapper>
      
      <SectionWrapper>
        <Footer />
      </SectionWrapper>
    </div>
  );
}
