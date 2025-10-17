export type EventItem = {
  id: string;
  status: "live" | "draft" | "archived";
  title: string;
  dateISO: string;
  durationMins: number;
  location: string;
  priceUSD: number;
  capacity: number;
  spotsLeft: number;
  images: string[];
  rating: number;
  reviewsCount: number;
  whatsapp?: string;
};

export type ReviewData = {
  id: string;
  rating: number;
  text: string;
  name: string;
  country: string;
  flag: string;
};
