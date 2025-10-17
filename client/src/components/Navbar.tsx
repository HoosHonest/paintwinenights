import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-serif font-bold text-primary" data-testid="text-brand-name">
              Artegena
            </h1>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <a href="#events" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-lg" data-testid="link-events">
              Events
            </a>
            <a href="#faq" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-lg" data-testid="link-faq">
              FAQ
            </a>
            <a href="#contact" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-lg" data-testid="link-contact">
              Contact
            </a>
          </div>

          <Button size="icon" variant="ghost" className="md:hidden" data-testid="button-menu">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
