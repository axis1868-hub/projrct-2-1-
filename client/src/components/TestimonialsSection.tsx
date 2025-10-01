import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Instagram, Twitter } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// Import attached fitness images
import fitness1 from "@assets/image_1759164285959.png";
import fitness2 from "@assets/image_1759164307678.png";
import fitness3 from "@assets/image_1759164317425.png";

interface Testimonial {
  name: string;
  username: string;
  role: string;
  content: string;
  rating: number;
  followers: string;
  image: string;
  platform: 'instagram' | 'twitter';
}

// //todo: remove mock functionality
const testimonials: Testimonial[] = [
  {
    name: "Marcus Johnson",
    username: "@marcusfitpro",
    role: "Personal Trainer & Nutritionist",
    content: "Game changer for my clients! The AI accuracy is incredible - it correctly identified my complex post-workout meal and broke down every macro. Makes nutrition coaching so much easier.",
    rating: 5,
    followers: "847K",
    image: fitness1,
    platform: "instagram"
  },
  {
    name: "Sarah Chen",
    username: "@sarahstrength",
    role: "Competitive Bodybuilder",
    content: "Finally, an app that gets it right. I prep 6 meals a day and Carbo AI nails the nutrition facts every single time. The meal history feature is perfect for tracking my cutting phases.",
    rating: 5,
    followers: "523K",
    image: fitness2,
    platform: "instagram"
  },
  {
    name: "David Park",
    username: "@davidfitlife",
    role: "Fitness Influencer",
    content: "I've tried every nutrition app out there, but Carbo AI is different. The AI actually understands portion sizes and mixed dishes. It's like having a nutritionist in your pocket.",
    rating: 5,
    followers: "1.2M",
    image: fitness3,
    platform: "twitter"
  },
  {
    name: "Alex Rivera",
    username: "@alexstrength",
    role: "Strength Coach",
    content: "My athletes love how fast it is. Just snap a photo of their post-game meal and boom - complete nutrition breakdown. The accuracy for restaurant meals is unmatched.",
    rating: 5,
    followers: "394K",
    image: fitness1,
    platform: "instagram"
  },
  {
    name: "Emma Thompson",
    username: "@emmahealthcoach",
    role: "Wellness Coach",
    content: "The meal recognition is incredibly smart. It even identifies homemade smoothies and gives accurate macro counts. My clients are hitting their goals faster than ever.",
    rating: 5,
    followers: "678K",
    image: fitness2,
    platform: "twitter"
  },
  {
    name: "Jake Morrison",
    username: "@jakefitness",
    role: "Fitness Model",
    content: "Perfect for contest prep! The AI understands complex meal compositions and tracks everything down to micronutrients. Essential tool for serious athletes.",
    rating: 5,
    followers: "956K",
    image: fitness3,
    platform: "instagram"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            Used by fitness professionals
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Trusted by your favorite{" "}
            <span className="text-primary">fitness influencers</span>
          </h2>
          
          <p className="text-xl text-muted-foreground">
            Join millions of users and top fitness professionals who trust Carbo AI 
            for accurate, instant nutrition tracking.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => {
            const PlatformIcon = testimonial.platform === 'instagram' ? Instagram : Twitter;
            
            return (
              <Card 
                key={index}
                className="group hover-elevate cursor-pointer transition-all duration-300"
                onClick={() => console.log(`Testimonial from ${testimonial.name} clicked`)}
                data-testid={`card-testimonial-${index}`}
              >
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-card-foreground mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="object-cover"
                      />
                      <AvatarFallback>
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-card-foreground">
                          {testimonial.name}
                        </h4>
                        <PlatformIcon className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {testimonial.username}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {testimonial.followers} followers
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center animate-fade-in-up" style={{animationDelay: "0.1s"}}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">2M+</div>
            <div className="text-muted-foreground">Active Users</div>
          </div>
          <div className="text-center animate-fade-in-up" style={{animationDelay: "0.2s"}}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">4.9</div>
            <div className="text-muted-foreground">App Rating</div>
          </div>
          <div className="text-center animate-fade-in-up" style={{animationDelay: "0.3s"}}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50M+</div>
            <div className="text-muted-foreground">Meals Analyzed</div>
          </div>
          <div className="text-center animate-fade-in-up" style={{animationDelay: "0.4s"}}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">95%</div>
            <div className="text-muted-foreground">Accuracy Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}