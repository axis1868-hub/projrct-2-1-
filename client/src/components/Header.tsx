import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Carbo AI</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#features" 
              className="text-muted-foreground hover:text-foreground transition-colors hover-elevate px-3 py-2 rounded-md"
              data-testid="link-features"
            >
              Features
            </a>
            <a 
              href="#testimonials" 
              className="text-muted-foreground hover:text-foreground transition-colors hover-elevate px-3 py-2 rounded-md"
              data-testid="link-testimonials"
            >
              Testimonials
            </a>
            <a 
              href="#pricing" 
              className="text-muted-foreground hover:text-foreground transition-colors hover-elevate px-3 py-2 rounded-md"
              data-testid="link-pricing"
            >
              Pricing
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => console.log('Sign in clicked')}
              data-testid="button-signin"
            >
              Sign In
            </Button>
            <Button 
              onClick={() => console.log('Get started clicked')}
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 animate-fade-in-up">
            <nav className="flex flex-col gap-4">
              <a 
                href="#features" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="mobile-link-features"
              >
                Features
              </a>
              <a 
                href="#testimonials" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="mobile-link-testimonials"
              >
                Testimonials
              </a>
              <a 
                href="#pricing" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="mobile-link-pricing"
              >
                Pricing
              </a>
              <div className="flex flex-col gap-2 pt-4">
                <Button 
                  variant="ghost" 
                  className="justify-start"
                  onClick={() => console.log('Mobile sign in clicked')}
                  data-testid="mobile-button-signin"
                >
                  Sign In
                </Button>
                <Button 
                  className="justify-start"
                  onClick={() => console.log('Mobile get started clicked')}
                  data-testid="mobile-button-get-started"
                >
                  Get Started
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}