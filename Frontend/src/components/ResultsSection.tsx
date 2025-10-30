import { CheckCircle2, AlertTriangle } from "lucide-react";
import { PredictionResult } from "./UploadSection";

interface ResultsSectionProps {
  result: PredictionResult | null;
}

export const ResultsSection = ({ result }: ResultsSectionProps) => {
  if (!result) return null;

  const isPneumonia = result.prediction === "PNEUMONIA";

  return (
    <section className="py-12 animate-fade-in">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto">
          <div
            className={`rounded-xl shadow-medical p-8 ${
              isPneumonia
                ? "bg-destructive/10 border-2 border-destructive"
                : "bg-success/10 border-2 border-success"
            }`}
          >
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                {isPneumonia ? (
                  <div className="w-16 h-16 rounded-full bg-destructive flex items-center justify-center animate-pulse-glow">
                    <AlertTriangle className="w-8 h-8 text-destructive-foreground" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-success-foreground" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {isPneumonia ? "Pneumonia Detected" : "Normal X-Ray"}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {isPneumonia
                    ? "The AI model has detected signs of pneumonia in the X-ray image. Please consult with a healthcare professional for proper diagnosis and treatment."
                    : "The AI model did not detect significant signs of pneumonia. However, always consult with a healthcare professional for comprehensive evaluation."}
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="text-sm text-muted-foreground mb-2">
                      Confidence Score
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-foreground">
                        {result.confidence}%
                      </span>
                      <span className="text-sm text-muted-foreground">
                        certainty
                      </span>
                    </div>
                  </div>

                  <div className="w-px h-16 bg-border" />

                  <div className="flex-1">
                    <div className="text-sm text-muted-foreground mb-2">
                      Classification
                    </div>
                    <div
                      className={`inline-flex px-4 py-2 rounded-full text-sm font-semibold ${
                        isPneumonia
                          ? "bg-destructive text-destructive-foreground"
                          : "bg-success text-success-foreground"
                      }`}
                    >
                      {result.prediction}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Disclaimer:</strong> This tool is for educational and screening purposes only. 
              Always seek professional medical advice for diagnosis and treatment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};