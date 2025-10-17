import { useState } from "react";
import { X, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDate } from "@/utils/formatters";
import type { EventItem } from "@shared/types";
import toast from "react-hot-toast";

interface ReserveModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ReserveModal({ event, isOpen, onClose }: ReserveModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [guests, setGuests] = useState("1");

  if (!event) return null;

  const maxGuests = Math.min(6, event.spotsLeft);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      eventId: event.id,
      guests: parseInt(guests),
      email,
      name,
      whatsapp: whatsapp || undefined,
    };

    console.log('Checkout payload:', payload);

    toast.success('Payment coming soon (Stripe/Wompi)', {
      duration: 3000,
    });

    onClose();
    setName("");
    setEmail("");
    setWhatsapp("");
    setGuests("1");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-reserve">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold" data-testid="text-modal-title">
            {event.title}
          </DialogTitle>
          <DialogDescription className="flex flex-col gap-1 text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span data-testid="text-modal-date">{formatDate(event.dateISO)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span data-testid="text-modal-location">{event.location}</span>
            </div>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div>
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1.5"
              data-testid="input-name"
            />
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1.5"
              data-testid="input-email"
            />
          </div>

          <div>
            <Label htmlFor="whatsapp">WhatsApp / Phone (optional)</Label>
            <Input
              id="whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="mt-1.5"
              placeholder="+57 300 123 4567"
              data-testid="input-whatsapp"
            />
          </div>

          <div>
            <Label htmlFor="guests">Number of Guests</Label>
            <Select value={guests} onValueChange={setGuests}>
              <SelectTrigger className="mt-1.5" data-testid="select-guests">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[...Array(maxGuests)].map((_, i) => (
                  <SelectItem key={i + 1} value={String(i + 1)}>
                    {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <p className="text-xs text-center text-muted-foreground" data-testid="text-modal-trust">
            Free cancellation up to 24h • Secure checkout
          </p>

          <Button type="submit" className="w-full rounded-lg py-3 font-semibold" data-testid="button-submit-reserve">
            Complete Reservation
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
