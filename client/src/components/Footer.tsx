import { MessageCircle, Instagram, Facebook } from "lucide-react";

interface FooterProps {
  lastUpdated?: string;
}

export default function Footer({ lastUpdated }: FooterProps) {
  return (
    <footer id="contact" className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4" data-testid="text-footer-brand">
              Artegena
            </h3>
            <p className="text-background/70 text-sm">
              Experience unforgettable Paint & Wine nights in Cartagena's vibrant Getsemaní neighborhood.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <a href="#events" className="block text-background/70 hover:text-background text-sm" data-testid="link-footer-events">
                Events
              </a>
              <a href="#faq" className="block text-background/70 hover:text-background text-sm" data-testid="link-footer-faq">
                FAQ
              </a>
              <a href="#contact" className="block text-background/70 hover:text-background text-sm" data-testid="link-footer-contact">
                Contact
              </a>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-4">
              <a 
                href="https://wa.me/573001234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover-elevate p-2 rounded-lg"
                data-testid="link-footer-whatsapp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="hover-elevate p-2 rounded-lg"
                data-testid="link-footer-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="hover-elevate p-2 rounded-lg"
                data-testid="link-footer-facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            {lastUpdated && (
              <p className="text-xs text-background/50" data-testid="text-last-updated">
                Last updated: {lastUpdated}
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/70">
          <p data-testid="text-copyright">&copy; 2025 Artegena. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
