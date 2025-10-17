# Design Guidelines: Artegena Paint & Wine Event Landing Page

## Design Approach: Experience-First Reference Design

**Primary References**: Airbnb (experience booking UI patterns) + Eventbrite (event discovery) + Creative workshop aesthetics

**Core Principle**: Create a warm, inviting, artistic experience that builds trust with tourists while showcasing the vibrant energy of Cartagena's Paint & Wine nights.

---

## Color Palette

### Light Mode (Primary)
- **Primary Brand**: 340 75% 48% (Wine Rose - warm, inviting red inspired by wine and Caribbean sunsets)
- **Primary Hover**: 340 75% 42% (Deeper wine for interactive states)
- **Background**: 30 15% 98% (Warm off-white, gallery-like)
- **Surface**: 0 0% 100% (Pure white for cards)
- **Text Primary**: 240 10% 15% (Soft black for readability)
- **Text Secondary**: 240 5% 45% (Muted gray)
- **Border**: 240 5% 88% (Subtle dividers)
- **Accent/Success**: 340 75% 48% (Consistent with primary)
- **Warning**: 25 90% 55% (Warm orange for "Only X left!")
- **Sold Out Overlay**: 0 0% 0% with 40% opacity

### Dark Mode
- **Background**: 240 10% 12% (Deep charcoal)
- **Surface**: 240 8% 18% (Elevated surfaces)
- **Primary**: 340 70% 58% (Lighter wine for visibility)
- **Text Primary**: 30 15% 95% (Warm white)
- **Text Secondary**: 240 5% 65%

---

## Typography

**Font Stack**: 
- **Primary**: 'Inter' for UI, 'Playfair Display' for headlines (Google Fonts)
- **Hierarchy**:
  - Hero Headline: Playfair Display, 600 weight, 2.5rem mobile / 4rem desktop
  - Section Headers: Inter, 700 weight, 1.75rem mobile / 2.25rem desktop  
  - Event Titles: Inter, 600 weight, 1.25rem
  - Body: Inter, 400 weight, 1rem
  - Small/Meta: Inter, 500 weight, 0.875rem

---

## Layout System

**Tailwind Spacing Primitives**: Consistently use 4, 6, 8, 12, 16, 20 units
- Component padding: p-6 mobile, p-8 desktop
- Section spacing: py-16 mobile, py-20 desktop
- Card gaps: gap-6
- Container: max-w-7xl with px-4 mobile, px-6 desktop

---

## Hero Section Design

**Layout**: Full-width background with centered content overlay
- Height: 85vh mobile, 75vh desktop (not forced 100vh)
- Background: Gradient overlay (340 75% 48% to 25 90% 55% at 45deg, 85% opacity) over warm Cartagena architecture/street art image
- Content: Centered column with max-w-3xl

**Elements**:
- Logo/Brand: Top left, white, 2rem height
- Headline: "Choose from Top Galleries in the heart of Getsemaní" - Playfair Display, white, center-aligned
- Subtext: 2 lines, white with 90% opacity, center-aligned, max-w-2xl
- CTA Group: Stacked on mobile, horizontal on desktop
  - Primary: "Browse Events" - Solid wine rose background, white text, rounded-full, px-8 py-3.5, bold
  - Secondary: "Message on WhatsApp" - Outline with backdrop-blur-md, white border, white text, rounded-full, px-8 py-3

---

## Review Cards Section

**Layout**: Grid immediately below hero
- Mobile: Single column stack, gap-4
- Desktop: 3 columns, gap-6
- Container: max-w-6xl, py-12

**Card Design**:
- Background: White (dark: surface color)
- Padding: p-6
- Border radius: rounded-2xl
- Shadow: shadow-md hover:shadow-lg transition
- Stars: Gold (45 90% 55%) filled icons, 1.25rem size
- Review text: Text-secondary, italic, 0.9rem, 2 lines max
- Attribution: Flex row with flag emoji, name, country in text-secondary

---

## Event Carousel Design

**Container**: Full-width section with py-16 background (30 15% 96% light / surface dark)

**Carousel Mechanics**:
- overflow-x-auto, scroll-snap-type: x mandatory, scroll-smooth
- Padding: pl-4 pr-4 mobile, pl-6 pr-6 desktop  
- Gap: gap-6 between cards
- Arrow controls: Absolute positioned, rounded-full, backdrop-blur-md white background, wine rose icon, hidden on mobile, block on lg:

**Progress Indicators**: Dot navigation below carousel
- Dots: w-2 h-2, rounded-full, transition-all
- Active: w-8, primary color
- Inactive: border, text-secondary opacity

---

## Event Card Design

**Card Structure**:
- Width: 340px (fixed for consistent scroll snap)
- Background: White surface, rounded-2xl
- Shadow: shadow-lg
- Overflow: hidden for image gallery

**Image Gallery** (Top):
- Height: 240px
- Swipeable: Embla Carousel with subtle pagination dots overlay
- Dots: Absolute bottom-3, centered, white with opacity, active full opacity
- Images: object-cover, aspect-ratio 16:10

**Content Section** (p-5):
- Event Title: Font-semibold, text-lg, text-primary, mb-2
- Date/Time Row: Flex, items-center, gap-2, text-sm, text-secondary with calendar icon
- Location: Truncate, text-sm, text-secondary with map pin icon
- Duration: Chip style, inline-flex, rounded-full, px-3 py-1, background 340 75% 95%, text primary
- Price: Font-bold, text-2xl, text-primary, mb-1
- Rating Row: Flex, items-center, gap-1, gold star + "4.9 (128)" in text-secondary

**Spots Indicator**:
- If ≤3: Orange badge "Only X left!", rounded-full, px-3 py-1, text-xs, font-medium
- If 0: Red "SOLD OUT" overlay on entire card with backdrop-blur

**Action Buttons** (mt-4, flex, gap-3):
- Primary: "Reserve Now" - Full primary button, rounded-lg, py-2.5, font-semibold
- Secondary: WhatsApp icon button - Outline, rounded-lg, px-4, backdrop-blur on image contexts

---

## Reserve Modal Design

**Overlay**: Fixed inset, backdrop-blur-sm, bg-black/40
**Modal**: 
- Centered, max-w-md, rounded-2xl, shadow-2xl
- Background: White surface
- Padding: p-6

**Header**: 
- Event title, text-lg, font-semibold, mb-1
- Date/location, text-sm, text-secondary, mb-6

**Form Fields**:
- All inputs: rounded-lg, border-2, px-4, py-2.5, focus:ring-2 ring-primary/20
- Labels: text-sm, font-medium, mb-1.5
- Spacing: mb-4 between fields
- Guests dropdown: Shows available spots limit

**Footer**:
- Trust text: text-xs, text-secondary, text-center, mb-4 ("Free cancellation • Secure checkout")
- Submit button: Full width, primary, rounded-lg, py-3, font-semibold

---

## FAQ Section

**Layout**: max-w-4xl, mx-auto, py-16
- Accordion style with rounded-lg borders
- Question: font-semibold, text-lg, cursor-pointer, p-4
- Answer: text-secondary, px-4 pb-4, expandable
- Chevron icon: transition-transform on expand

---

## Footer Design

**Structure**: Three-column grid desktop, stack mobile
- Background: 240 10% 15% (dark) with text-white
- Padding: py-12

**Columns**:
1. Brand + Social icons (white with hover:primary)
2. Quick nav links (text-secondary hover:white)
3. WhatsApp CTA + Last updated timestamp (text-xs, opacity-70)

---

## Images Strategy

**Hero Image**: Wide-angle vibrant shot of Cartagena's Getsemaní neighborhood - colorful colonial architecture, street art, or sunset over the old city. Must have warm, inviting tones that complement the wine rose overlay.

**Event Gallery Images**: Each event needs 3-5 high-quality photos showing:
- Finished painting examples
- Participants enjoying wine and painting
- Venue ambiance/setup
- Close-ups of paint supplies and wine

**Placeholder Approach**: Use vibrant gradient placeholders (340 75% 48% to 25 90% 55%) with centered white text indicating image type until real photos available.

---

## Accessibility Standards

- Focus states: 2px ring in primary color with offset
- Touch targets: Minimum 44x44px
- Contrast: AA compliant (4.5:1 text, 3:1 UI)
- Semantic HTML: nav, main, section, article elements
- Keyboard navigation: Tab order follows visual hierarchy, escape closes modals
- ARIA labels: All interactive elements, carousel controls, modal states