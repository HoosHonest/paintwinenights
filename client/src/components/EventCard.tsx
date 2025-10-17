import { Calendar, MapPin, Clock, Star, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ImageGallery from "./ImageGallery";
import { formatPriceUSD, formatDate, formatDuration, makeWhatsAppLink } from "@/utils/formatters";
import type { EventItem } from "@shared/types";

interface EventCardProps {
  event: EventItem;
  onReserve: () => void;
}

export default function EventCard({ event, onReserve }: EventCardProps) {
  const isSoldOut = event.spotsLeft <= 0;
  const isLowSpots = event.spotsLeft > 0 && event.spotsLeft <= 3;

  return (
    <Card className="w-[340px] flex-shrink-0 snap-center overflow-hidden" data-testid={`card-event-${event.id}`}>
      <div className="relative">
        <ImageGallery images={event.images} alt={event.title} />
        {isSoldOut && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <Badge variant="destructive" className="text-lg font-bold px-6 py-2" data-testid="badge-sold-out">
              SOLD OUT
            </Badge>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2" data-testid={`text-title-${event.id}`}>
          {event.title}
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span data-testid={`text-date-${event.id}`}>{formatDate(event.dateISO)}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="truncate" data-testid={`text-location-${event.id}`}>{event.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs" data-testid={`badge-duration-${event.id}`}>
              <Clock className="h-3 w-3 mr-1" />
              {formatDuration(event.durationMins)}
            </Badge>
            {isLowSpots && (
              <Badge className="text-xs bg-chart-2 text-white" data-testid={`badge-low-spots-${event.id}`}>
                Only {event.spotsLeft} left!
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-2xl font-bold text-foreground" data-testid={`text-price-${event.id}`}>
            {formatPriceUSD(event.priceUSD)}
          </span>
          <span className="text-sm text-muted-foreground">USD</span>
        </div>

        <div className="flex items-center gap-1 mb-4">
          <Star className="h-4 w-4 fill-chart-2 text-chart-2" />
          <span className="text-sm font-medium" data-testid={`text-rating-${event.id}`}>
            {event.rating}
          </span>
          <span className="text-sm text-muted-foreground">({event.reviewsCount})</span>
        </div>

        <div className="flex gap-3">
          <Button 
            className="flex-1 rounded-lg font-semibold"
            onClick={onReserve}
            disabled={isSoldOut}
            data-testid={`button-reserve-${event.id}`}
          >
            Reserve Now
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="rounded-lg"
            onClick={() => window.open(makeWhatsAppLink(event), '_blank')}
            data-testid={`button-whatsapp-${event.id}`}
          >
            <MessageCircle className="h-5 w-5" />
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-3" data-testid="text-trust">
          Free cancellation up to 24h • Secure checkout
        </p>
      </div>
    </Card>
  );
}
