import { Button } from "@/components/ui/button";
import { ArrowRight, Camera, Sparkles } from "lucide-react";
import mobileScanning from "@assets/generated_images/Mobile_food_scanning_interface_9f09d736.png";
import mobileDashboard from "@assets/generated_images/Nutrition_dashboard_mobile_mockup_4c429e63.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      
      <div className="container mx-auto px-4 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              AI-Powered Nutrition Analysis
            </div>
            
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Track your calories with{" "}
                <span className="text-primary">just a picture</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl">
                Meet Carbo AI, the AI-powered app for easy calorie tracking. Snap a 
                photo, scan a barcode, or describe your meal and get instant calorie 
                and nutrient info.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="group"
                onClick={() => console.log('Download app clicked')}
                data-testid="button-download-app"
              >
                <Camera className="w-5 h-5 mr-2" />
                Download App
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => console.log('Watch demo clicked')}
                data-testid="button-watch-demo"
              >
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-2">
                {/* //todo: remove mock functionality */}
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent border-2 border-background"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-semibold">Loved by 2M users</div>
                <div className="text-muted-foreground">4.9 rating</div>
              </div>
            </div>
          </div>

          {/* Mobile Mockups */}
          <div className="relative lg:scale-110">
            <div className="relative max-w-md mx-auto">
              {/* Main phone */}
              <div className="relative animate-float">
                <img 
                  src={mobileScanning} 
                  alt="Carbo AI food scanning interface"
                  className="w-full max-w-xs mx-auto drop-shadow-2xl hover-elevate rounded-[2rem]"
                  data-testid="img-mobile-scanning"
                />
              </div>
              
              {/* Secondary phone */}
              <div className="absolute -right-8 top-16 animate-float" style={{animationDelay: "1s"}}>
                <img 
                  src={mobileDashboard} 
                  alt="Nutrition dashboard"
                  className="w-32 opacity-80 drop-shadow-xl hover-elevate rounded-[1rem] hover:opacity-100 transition-opacity cursor-pointer"
                  data-testid="img-mobile-dashboard"
                  onClick={() => console.log('Dashboard mockup clicked')}
                />
              </div>

              {/* Floating stats */}
              <div className="absolute -left-8 top-12 animate-fade-in-up bg-card border border-card-border rounded-lg p-3 shadow-lg" style={{animationDelay: "2s"}}>
                <div className="text-xs text-muted-foreground">Today's Goal</div>
                <div className="text-lg font-bold text-primary">1,847 cal</div>
              </div>
              
              <div className="absolute -right-4 bottom-12 animate-fade-in-up bg-card border border-card-border rounded-lg p-3 shadow-lg" style={{animationDelay: "2.5s"}}>
                <div className="text-xs text-muted-foreground">Protein</div>
                <div className="text-lg font-bold text-accent">142g</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}