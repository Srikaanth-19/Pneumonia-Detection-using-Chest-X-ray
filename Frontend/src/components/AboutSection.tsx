import { Heart, AlertCircle, Stethoscope, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "What is Pneumonia?",
    description: "A serious lung infection that inflames air sacs, potentially filling them with fluid or pus, causing breathing difficulties and requiring prompt treatment."
  },
  {
    icon: AlertCircle,
    title: "Why Early Detection?",
    description: "Early diagnosis significantly improves treatment outcomes, reduces complications, and can save lives through timely medical intervention."
  },
  {
    icon: Stethoscope,
    title: "AI-Powered Analysis",
    description: "Our deep learning model analyzes chest X-rays with high accuracy, providing rapid preliminary assessments to support healthcare decisions."
  },
  {
    icon: TrendingUp,
    title: "Clinical Accuracy",
    description: "Trained on thousands of verified medical images, achieving diagnostic performance comparable to experienced radiologists."
  }
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Understanding Pneumonia Detection
          </h2>
          <p className="text-lg text-muted-foreground">
            Leveraging artificial intelligence for faster, more accessible healthcare diagnostics
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl bg-card shadow-card hover:shadow-medical transition-smooth animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-lg gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};