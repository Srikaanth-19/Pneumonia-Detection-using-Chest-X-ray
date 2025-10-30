import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { UploadSection, PredictionResult } from "@/components/UploadSection";
import { ResultsSection } from "@/components/ResultsSection";
import { HistorySection } from "@/components/HistorySection";
import { Footer } from "@/components/Footer";

const Index = () => {
  const [currentResult, setCurrentResult] = useState<PredictionResult | null>(null);
  const [history, setHistory] = useState<PredictionResult[]>([]);

  const handlePrediction = (result: PredictionResult) => {
    setCurrentResult(result);
    setHistory(prev => [result, ...prev]);
    
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <UploadSection onPrediction={handlePrediction} />
      <div id="results">
        <ResultsSection result={currentResult} />
      </div>
      <HistorySection history={history} />
      <Footer />
    </div>
  );
};

export default Index;