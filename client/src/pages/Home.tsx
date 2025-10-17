import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import EventCarousel from "@/components/EventCarousel";
import ReserveModal from "@/components/ReserveModal";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { fetchEventsFromSheet } from "@/utils/fetchEventsFromSheet";
import type { EventItem } from "@shared/types";
import { Toaster } from "react-hot-toast";
import paintEvent from '@assets/generated_images/Paint_and_wine_event_b55f3f0a.png';
import paintingDetails from '@assets/generated_images/Painting_workshop_close-up_details_520ab2d5.png';
import finishedPainting from '@assets/generated_images/Finished_sunset_painting_example_4c50dd74.png';

export default function Home() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    setIsLoading(true);
    const { events: fetchedEvents, lastUpdated: timestamp } = await fetchEventsFromSheet();
    
    // TODO: Remove mock data when Google Sheets is connected
    // If no events from sheet, use mock data for demo
    if (fetchedEvents.length === 0) {
      const mockEvents: EventItem[] = [
        {
          id: 'evt_01',
          status: 'live',
          title: 'Paint & Wine – Caribbean Sunset',
          dateISO: '2025-10-20T19:00:00-05:00',
          durationMins: 120,
          location: 'Getsemaní, Cartagena',
          priceUSD: 25,
          capacity: 16,
          spotsLeft: 9,
          images: [paintEvent, paintingDetails, finishedPainting],
          rating: 4.9,
          reviewsCount: 128,
          whatsapp: '573001234567'
        },
        {
          id: 'evt_02',
          status: 'live',
          title: 'Tropical Flowers Workshop',
          dateISO: '2025-10-21T18:30:00-05:00',
          durationMins: 150,
          location: 'Plaza Trinidad, Getsemaní',
          priceUSD: 30,
          capacity: 12,
          spotsLeft: 2,
          images: [paintingDetails, finishedPainting, paintEvent],
          rating: 4.8,
          reviewsCount: 95,
          whatsapp: '573001234567'
        },
        {
          id: 'evt_03',
          status: 'live',
          title: 'Abstract Art & Cocktails',
          dateISO: '2025-10-22T20:00:00-05:00',
          durationMins: 120,
          location: 'Calle del Arsenal, Getsemaní',
          priceUSD: 35,
          capacity: 10,
          spotsLeft: 0,
          images: [finishedPainting, paintEvent, paintingDetails],
          rating: 4.9,
          reviewsCount: 156,
          whatsapp: '573001234567'
        }
      ];
      setEvents(mockEvents);
    } else {
      setEvents(fetchedEvents);
    }
    
    setLastUpdated(timestamp);
    setIsLoading(false);
  };

  const handleReserve = (event: EventItem) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  // Generate structured data for SEO
  const generateStructuredData = () => {
    if (events.length === 0) return null;

    const itemListElement = events.map((event, index) => ({
      "@type": "Event",
      "name": event.title,
      "startDate": event.dateISO,
      "location": {
        "@type": "Place",
        "name": event.location,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Cartagena",
          "addressCountry": "CO"
        }
      },
      "offers": {
        "@type": "Offer",
        "price": event.priceUSD,
        "priceCurrency": "USD",
        "availability": event.spotsLeft > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut"
      },
      "position": index + 1
    }));

    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": itemListElement
    };
  };

  return (
    <div className="min-h-screen">
      {events.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(generateStructuredData())}
        </script>
      )}
      
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Reviews />
        <EventCarousel events={events} onReserve={handleReserve} />
        <FAQ />
      </main>
      <Footer lastUpdated={lastUpdated} />
      
      <ReserveModal 
        event={selectedEvent} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
      />
      
      <Toaster position="top-center" />
    </div>
  );
}
