import EventCarousel from '../EventCarousel';
import paintEvent from '@assets/generated_images/Paint_and_wine_event_b55f3f0a.png';
import paintingDetails from '@assets/generated_images/Painting_workshop_close-up_details_520ab2d5.png';
import finishedPainting from '@assets/generated_images/Finished_sunset_painting_example_4c50dd74.png';

export default function EventCarouselExample() {
  const mockEvents = [
    {
      id: 'evt_01',
      status: 'live' as const,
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
      status: 'live' as const,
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
    }
  ];

  return <EventCarousel events={mockEvents} onReserve={(e) => console.log('Reserve', e.id)} />;
}
