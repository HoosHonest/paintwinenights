import { useState } from 'react';
import ReserveModal from '../ReserveModal';
import { Button } from '@/components/ui/button';
import { Toaster } from 'react-hot-toast';
import paintEvent from '@assets/generated_images/Paint_and_wine_event_b55f3f0a.png';

export default function ReserveModalExample() {
  const [isOpen, setIsOpen] = useState(false);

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
    images: [paintEvent],
    rating: 4.9,
    reviewsCount: 128,
    whatsapp: '573001234567'
  };

  return (
    <>
      <div className="p-8">
        <Button onClick={() => setIsOpen(true)}>Open Reserve Modal</Button>
      </div>
      <ReserveModal event={mockEvent} isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <Toaster />
    </>
  );
}
