import { Calendar, CheckCircle2, AlertTriangle } from "lucide-react";
import { PredictionResult } from "./UploadSection";

interface HistorySectionProps {
  history: PredictionResult[];
}

export const HistorySection = ({ history }: HistorySectionProps) => {
  if (history.length === 0) return null;

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Recent Predictions
            </h2>
            <p className="text-lg text-muted-foreground">
              Your latest pneumonia detection results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {history.slice(0, 3).map((item, index) => {
              const isPneumonia = item.prediction === "PNEUMONIA";
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl shadow-card overflow-hidden hover:shadow-medical transition-smooth animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-48 bg-muted">
                    <img
                      src={item.image}
                      alt={`Prediction ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
                        isPneumonia
                          ? "bg-destructive text-destructive-foreground"
                          : "bg-success text-success-foreground"
                      }`}
                    >
                      {item.prediction}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {isPneumonia ? (
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      )}
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {item.confidence}% Confidence
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.timestamp.toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          isPneumonia ? "bg-destructive" : "bg-success"
                        }`}
                        style={{ width: `${item.confidence}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};