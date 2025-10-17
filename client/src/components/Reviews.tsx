import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { ReviewData } from "@shared/types";

const reviews: ReviewData[] = [
  {
    id: "1",
    rating: 5,
    text: "Amazing experience! The instructor was so patient and the wine was delicious. Perfect evening activity in Cartagena.",
    name: "Sarah M.",
    country: "United States",
    flag: "🇺🇸"
  },
  {
    id: "2",
    rating: 5,
    text: "Best tourist activity we did in Colombia! Great atmosphere, friendly people, and I actually created something beautiful.",
    name: "James L.",
    country: "United Kingdom",
    flag: "🇬🇧"
  },
  {
    id: "3",
    rating: 5,
    text: "Highly recommend for couples! Romantic, fun, and such a unique way to experience Getsemaní's art culture.",
    name: "Marie D.",
    country: "France",
    flag: "🇫🇷"
  }
];

export default function Reviews() {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card 
              key={review.id} 
              className="p-6 hover-elevate active-elevate-2 transition-shadow"
              data-testid={`card-review-${review.id}`}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-5 w-5 fill-chart-2 text-chart-2" 
                    data-testid={`icon-star-${i}`}
                  />
                ))}
              </div>
              
              <p className="text-sm text-muted-foreground italic mb-4 line-clamp-3" data-testid={`text-review-${review.id}`}>
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="text-lg" data-testid={`text-flag-${review.id}`}>{review.flag}</span>
                <span data-testid={`text-reviewer-${review.id}`}>{review.name}</span>
                <span>•</span>
                <span data-testid={`text-country-${review.id}`}>{review.country}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
