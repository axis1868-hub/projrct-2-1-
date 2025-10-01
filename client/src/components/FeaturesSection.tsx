import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Brain, BarChart3, Zap, Smartphone, Clock } from "lucide-react";
import mobileScanning from "@assets/generated_images/Mobile_food_scanning_interface_9f09d736.png";
import mobileDashboard from "@assets/generated_images/Nutrition_dashboard_mobile_mockup_4c429e63.png";

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  badge: string;
  mockup: string;
}

const features: Feature[] = [
  {
    icon: Camera,
    title: "Snap & Analyze",
    description: "Simply take a photo of your meal and our AI instantly identifies the food and calculates nutrition facts.",
    badge: "AI Vision",
    mockup: mobileScanning
  },
  {
    icon: Brain,
    title: "Smart Recognition",
    description: "Advanced machine learning recognizes thousands of foods, dishes, and ingredients with 95% accuracy.",
    badge: "Machine Learning",
    mockup: mobileDashboard
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description: "Track calories, macros, vitamins, and minerals. Get insights into your nutrition patterns over time.",
    badge: "Analytics",
    mockup: mobileDashboard
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get nutrition information in under 3 seconds. No manual searching or typing required.",
    badge: "Fast",
    mockup: mobileScanning
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Designed for mobile with offline capabilities. Track your nutrition anywhere, anytime.",
    badge: "Mobile",
    mockup: mobileDashboard
  },
  {
    icon: Clock,
    title: "Meal History",
    description: "Keep track of your daily, weekly, and monthly nutrition intake with detailed meal history.",
    badge: "Tracking",
    mockup: mobileDashboard
  }
];

export default function FeaturesSection() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-accent text-sm font-medium mb-6">
            <Brain className="w-4 h-4" />
            Powered by Advanced AI
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything you need for{" "}
            <span className="text-primary">smart nutrition tracking</span>
          </h2>
          
          <p className="text-xl text-muted-foreground">
            Our AI-powered features make nutrition tracking effortless and accurate, 
            helping you achieve your health goals faster.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index}
                className={`group cursor-pointer transition-all duration-300 hover-elevate ${
                  selectedFeature === index ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => {
                  setSelectedFeature(selectedFeature === index ? null : index);
                  console.log(`Feature ${feature.title} clicked`);
                }}
                data-testid={`card-feature-${index}`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mobile Mockup Demo */}
        {selectedFeature !== null && (
          <div className="max-w-md mx-auto animate-fade-in-up">
            <div className="bg-card border border-card-border rounded-2xl p-8 shadow-xl">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">
                  {features[selectedFeature].title}
                </h3>
                <p className="text-muted-foreground">
                  {features[selectedFeature].description}
                </p>
              </div>
              
              <div className="relative">
                <img 
                  src={features[selectedFeature].mockup} 
                  alt={`${features[selectedFeature].title} demo`}
                  className="w-full max-w-xs mx-auto drop-shadow-xl rounded-[1.5rem] animate-float"
                  data-testid={`img-feature-demo-${selectedFeature}`}
                />
                
                {/* Close button */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFeature(null);
                    console.log('Feature demo closed');
                  }}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-card border border-card-border rounded-full flex items-center justify-center hover-elevate"
                  data-testid="button-close-demo"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}