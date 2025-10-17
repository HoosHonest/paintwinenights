import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import EventCard from "./EventCard";
import type { EventItem } from "@shared/types";

interface EventCarouselProps {
  events: EventItem[];
  onReserve: (event: EventItem) => void;
}

export default function EventCarousel({ events, onReserve }: EventCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 356;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScrollButtons, 300);
    }
  };

  if (events.length === 0) {
    return (
      <section id="events" className="py-16 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-4">Upcoming Events</h2>
          <p className="text-center text-muted-foreground">No events available at the moment. Check back soon!</p>
        </div>
      </section>
    );
  }

  return (
    <section id="events" className="py-16 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-serif font-bold text-center mb-12" data-testid="text-section-title">
          Upcoming Events
        </h2>

        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 px-2 -mx-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={checkScrollButtons}
            data-testid="carousel-container"
          >
            {events.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                onReserve={() => onReserve(event)}
              />
            ))}
          </div>

          <Button
            size="icon"
            variant="ghost"
            className={`hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white backdrop-blur-md shadow-lg ${!canScrollLeft && 'opacity-50 cursor-not-allowed'}`}
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            data-testid="button-carousel-left"
          >
            <ChevronLeft className="h-5 w-5 text-primary" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            className={`hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white backdrop-blur-md shadow-lg ${!canScrollRight && 'opacity-50 cursor-not-allowed'}`}
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            data-testid="button-carousel-right"
          >
            <ChevronRight className="h-5 w-5 text-primary" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {events.map((_, index) => (
              <div
                key={index}
                className="h-1 rounded-full bg-border transition-all"
                style={{ width: index === 0 ? '32px' : '8px' }}
                data-testid={`carousel-progress-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
