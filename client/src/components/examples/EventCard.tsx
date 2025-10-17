import EventCard from '../EventCard';
import paintEvent from '@assets/generated_images/Paint_and_wine_event_b55f3f0a.png';
import paintingDetails from '@assets/generated_images/Painting_workshop_close-up_details_520ab2d5.png';
import finishedPainting from '@assets/generated_images/Finished_sunset_painting_example_4c50dd74.png';

export default function EventCardExample() {
  const mockEvent = {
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
  };

  return (
    <div className="p-8 bg-accent/30">
      <EventCard event={mockEvent} onReserve={() => console.log('Reserve clicked')} />
    </div>
  );
}
