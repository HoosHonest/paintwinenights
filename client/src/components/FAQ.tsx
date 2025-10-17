import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What's included in the Paint & Wine experience?",
    answer: "All materials are provided including canvas, paints, brushes, and apron. You'll also receive a glass of wine (or non-alcoholic beverage) and light snacks. Our professional artist guides you step-by-step to create your masterpiece."
  },
  {
    question: "Do I need any painting experience?",
    answer: "Not at all! Our events are designed for complete beginners. Our talented instructors guide you through each step, ensuring everyone creates something beautiful regardless of skill level."
  },
  {
    question: "Where are the events located in Getsemaní?",
    answer: "All our partner galleries are located in the historic Getsemaní neighborhood of Cartagena. Exact addresses are provided upon booking. The area is easily accessible by taxi or walking from the old town."
  },
  {
    question: "What languages are the classes taught in?",
    answer: "Most classes are bilingual (Spanish and English). Some instructors also speak French or German. Language availability is noted on each event listing."
  },
  {
    question: "What's your cancellation policy?",
    answer: "We offer free cancellation up to 24 hours before the event. Cancellations made less than 24 hours in advance are non-refundable. You can reschedule to another date at no extra cost (subject to availability)."
  },
  {
    question: "What should I bring or wear?",
    answer: "Just bring yourself and a creative spirit! We provide aprons, but we recommend wearing casual clothes. The venue is air-conditioned, so bring a light jacket if you get cold easily. You'll take your painting home at the end!"
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-serif font-bold text-center mb-12" data-testid="text-faq-title">
          Frequently Asked Questions
        </h2>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border rounded-lg px-6"
              data-testid={`accordion-item-${index}`}
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline" data-testid={`accordion-trigger-${index}`}>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground" data-testid={`accordion-content-${index}`}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
