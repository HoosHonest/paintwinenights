import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Cartagena_Getsemaní_neighborhood_hero_d2665ffd.png";

export default function Hero() {
  const scrollToEvents = () => {
    const eventsSection = document.getElementById('events');
    if (eventsSection) {
      eventsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/573001234567', '_blank');
  };

  return (
    <section className="relative min-h-[85vh] lg:min-h-[75vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-chart-2/85" />
      </div>
      
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 
          className="font-serif font-semibold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight"
          data-testid="text-hero-headline"
        >
          Choose from Top Galleries in the heart of Getsemaní
        </h1>
        
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtext">
          Experience the vibrant art scene of Cartagena with our paint & wine nights. 
          Create unforgettable memories in authentic galleries with expert artists.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            className="rounded-full px-8 py-6 text-base font-bold"
            onClick={scrollToEvents}
            data-testid="button-browse-events"
          >
            Browse Events
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-6 text-base font-semibold bg-white/10 backdrop-blur-md border-white text-white hover:bg-white/20"
            onClick={openWhatsApp}
            data-testid="button-whatsapp-cta"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Message on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
