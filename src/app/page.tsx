import { ChemistrySection } from "@/components/ChemistrySection";
import { CodeShowcase } from "@/components/CodeShowcase";
import { Footer } from "@/components/Footer";
import { FreshnessSimulator } from "@/components/FreshnessSimulator";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";
import { ProblemObjective } from "@/components/ProblemObjective";
import { ScopeSection } from "@/components/ScopeSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProblemObjective />
        <HowItWorks />
        <ChemistrySection />
        <FreshnessSimulator />
        <CodeShowcase />
        <ScopeSection />
      </main>
      <Footer />
    </div>
  );
}
