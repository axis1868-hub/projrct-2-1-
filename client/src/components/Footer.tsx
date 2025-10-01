import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Zap, Twitter, Instagram, Facebook, Mail } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscribe:', email);
    setEmail("");
  };

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <div className="py-16 border-b border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Stay updated with nutrition insights
            </h3>
            <p className="text-muted-foreground mb-8">
              Get the latest features, nutrition tips, and AI updates delivered to your inbox.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                required
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit"
                data-testid="button-newsletter-subscribe"
              >
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Main Footer */}
        <div className="py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo & Description */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">Carbo AI</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                The smartest way to track your nutrition. AI-powered food analysis 
                that helps you reach your health goals effortlessly.
              </p>
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => console.log('Twitter clicked')}
                  data-testid="button-social-twitter"
                >
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => console.log('Instagram clicked')}
                  data-testid="button-social-instagram"
                >
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => console.log('Facebook clicked')}
                  data-testid="button-social-facebook"
                >
                  <Facebook className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold mb-6">Product</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li>
                  <a 
                    href="#features" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-features"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a 
                    href="#pricing" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-pricing"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a 
                    href="#api" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-api"
                  >
                    API
                  </a>
                </li>
                <li>
                  <a 
                    href="#integrations" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-integrations"
                  >
                    Integrations
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-6">Support</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li>
                  <a 
                    href="#help" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-help"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a 
                    href="#contact" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-contact"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a 
                    href="#status" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-status"
                  >
                    Service Status
                  </a>
                </li>
                <li>
                  <a 
                    href="#community" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-community"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold mb-6">Legal</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li>
                  <a 
                    href="#privacy" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-privacy"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a 
                    href="#terms" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-terms"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a 
                    href="#cookies" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-cookies"
                  >
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a 
                    href="#security" 
                    className="hover:text-foreground transition-colors hover-elevate py-1 px-2 rounded -mx-2"
                    data-testid="footer-link-security"
                  >
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Carbo AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span data-testid="text-made-with">Made with ❤️ for healthier living</span>
          </div>
        </div>
      </div>
    </footer>
  );
}