import { useState, useRef } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface UploadSectionProps {
  onPrediction: (result: PredictionResult) => void;
}

export interface PredictionResult {
  prediction: "NORMAL" | "PNEUMONIA";
  confidence: number;
  image: string;
  timestamp: Date;
}

export const UploadSection = ({ onPrediction }: UploadSectionProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG or JPG)");
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handlePredict = async () => {
    if (!selectedFile || !preview) return;

    setIsLoading(true);
    setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 10, 90));
    }, 200);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      // For demonstration, simulate API call
      // Replace with actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulated response - replace with actual API call
      const mockResult: PredictionResult = {
        prediction: Math.random() > 0.5 ? "PNEUMONIA" : "NORMAL",
        confidence: Math.floor(Math.random() * 20) + 80,
        image: preview,
        timestamp: new Date(),
      };

      clearInterval(progressInterval);
      setProgress(100);
      
      onPrediction(mockResult);
      toast.success("Analysis complete!");
      
      // Reset after short delay
      setTimeout(() => {
        setSelectedFile(null);
        setPreview(null);
        setProgress(0);
      }, 1000);
    } catch (error) {
      toast.error("Failed to analyze X-ray. Please try again.");
      console.error("Prediction error:", error);
    } finally {
      setIsLoading(false);
      clearInterval(progressInterval);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <section id="upload" className="py-20">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Upload Chest X-Ray
            </h2>
            <p className="text-lg text-muted-foreground">
              Upload a chest X-ray image for AI-powered pneumonia detection
            </p>
          </div>

          <div className="bg-card rounded-xl shadow-card p-8 space-y-6">
            {!preview ? (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-smooth hover:bg-accent/5"
              >
                <Upload className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Drop X-Ray Image Here
                </h3>
                <p className="text-muted-foreground mb-4">
                  or click to browse files
                </p>
                <p className="text-sm text-muted-foreground">
                  Supports: PNG, JPG (max 10MB)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden bg-muted">
                  <img
                    src={preview}
                    alt="X-ray preview"
                    className="w-full h-auto"
                  />
                  <button
                    onClick={clearFile}
                    className="absolute top-4 right-4 p-2 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-smooth"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {isLoading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Analyzing X-ray...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full gradient-hero transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Button
                  onClick={handlePredict}
                  disabled={isLoading}
                  variant="medical"
                  size="lg"
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Predict Pneumonia"
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};