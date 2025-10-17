# Artegena - Paint & Wine Events Landing Page

## Overview

Artegena is a mobile-first event landing page for Paint & Wine nights in Cartagena, Colombia. The application allows tourists to browse, discover, and book creative workshop experiences in the historic Getsemaní neighborhood. The platform uses Google Sheets as a content management system, enabling non-technical event organizers to manage event listings without redeploying the application.

**Core Features:**
- Live event discovery with horizontal carousel browsing
- Google Sheets-based CMS for event management
- Mobile-optimized design with progressive enhancement for desktop
- Event reservation flow with Stripe-ready payment integration (stub)
- WhatsApp quick contact integration
- WCAG AA compliant accessibility
- SEO optimization with structured data

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- Mobile-first responsive design philosophy

**UI Component System:**
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for styling with custom design tokens
- shadcn/ui component patterns ("New York" style)
- Custom CSS variables for theme consistency (light/dark mode support)

**State Management:**
- TanStack Query (React Query) for server state and data fetching
- Local component state with React hooks
- No global client-side cache for event data (always fetch fresh)

**Design System:**
- Primary brand color: Wine Rose (HSL: 340 75% 48%)
- Typography: Inter for UI, Playfair Display for headlines
- Tailwind spacing primitives (4, 6, 8, 12, 16, 20 units)
- Custom elevation system via CSS variables (--elevate-1, --elevate-2)

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- Minimal REST API surface (routes defined in `server/routes.ts`)
- In-memory storage abstraction (`MemStorage` implementing `IStorage` interface)
- Separation of concerns: routes, storage, and server setup

**Development Environment:**
- Vite middleware integration for HMR in development
- Custom logging middleware for API request tracking
- Replit-specific plugins for error overlays and dev tools

**Data Flow:**
- No backend database for events (events come from Google Sheets)
- User schema defined with Drizzle ORM (prepared for future auth)
- Events fetched client-side directly from published Google Sheets CSV

### Content Management Strategy

**Google Sheets as CMS:**
- Events stored in a Google Sheet with strict column schema
- Sheet published as CSV via Google Sheets publish API
- Client-side CSV parsing with Papa Parse library
- Environment variables store Sheet ID and GID

**Event Schema:**
```
id, status, title, dateISO, durationMins, location, priceUSD, 
capacity, spotsLeft, images, rating, reviewsCount, whatsapp
```

**Content Filtering Rules:**
- Only display events with `status === "live"`
- Hide sold-out events (`spotsLeft <= 0`)
- No caching - fetch fresh data on each page load
- Fallback to mock data when Sheet credentials not configured

**Future Automation Path:**
- Stripe webhook → Zapier/Make → Google Sheets
- Auto-decrement `spotsLeft` on successful checkout
- Maintains data consistency without backend database

### Payment Integration Architecture

**Current Implementation (MVP Stub):**
- Reservation modal with form validation
- Collects: name, email, phone/WhatsApp, guest count
- Shows toast notification: "Payment coming soon"
- Validates guest count against available spots

**Stripe Integration (Prepared):**
- `@stripe/stripe-js` and `@stripe/react-stripe-js` already installed
- TODO markers in code for Stripe Checkout session creation
- Intended flow: Client → API endpoint → Stripe Checkout → Success redirect
- Event ID and guest count passed to payment session

**Form Validation:**
- React Hook Form with Zod resolvers (dependencies installed)
- Email pattern validation
- Guest count constraints (1-6, max = spotsLeft)
- Required fields: name, email

### Accessibility & SEO

**Accessibility Features:**
- Semantic HTML structure (nav, section, article elements)
- Keyboard navigation support via Radix UI primitives
- ARIA labels and roles throughout components
- Focus management in modals and carousels
- WCAG AA color contrast compliance

**SEO Optimization:**
- Meta tags in HTML head (title, description)
- Open Graph protocol tags for social sharing
- Schema.org structured data (referenced in design docs)
- Semantic heading hierarchy
- Alt text for all images

### Image Asset Strategy

**Current Approach:**
- Static images in `/attached_assets/generated_images/`
- Vite alias `@assets` for asset imports
- Images imported directly in components
- Mock event data uses imported image references

**Production Strategy:**
- Images stored on Google Drive or CDN
- Image URLs in Google Sheets (pipe-separated for galleries)
- Dynamic image loading from external URLs

## External Dependencies

### Third-Party Services

**Google Sheets API:**
- Purpose: Headless CMS for event management
- Integration: Public CSV export via `gviz/tq` endpoint
- Configuration: `VITE_SHEET_ID` and `VITE_SHEET_GID` environment variables
- No authentication required (public sheet)

**Stripe (Prepared):**
- Purpose: Payment processing for event bookings
- Status: Dependencies installed, integration pending
- Libraries: `@stripe/stripe-js`, `@stripe/react-stripe-js`
- Intended flow: Checkout Sessions API

**WhatsApp Business:**
- Purpose: Direct customer communication
- Integration: `wa.me` URL scheme with pre-filled messages
- Phone numbers stored per-event in Google Sheets

### Database & ORM

**Drizzle ORM:**
- Configured for PostgreSQL via `@neondatabase/serverless`
- Schema defined in `shared/schema.ts` (users table)
- Current usage: Minimal (prepared for future auth)
- Migration system: Drizzle Kit with `db:push` command

**Database Strategy:**
- No database for event data (Google Sheets serves this role)
- User authentication schema defined but not implemented
- Prepared for future features: user accounts, booking history

### UI Component Libraries

**Radix UI:**
- Complete suite of accessible, unstyled primitives
- Components: Dialog, Accordion, Select, Toast, Tooltip, etc.
- Ensures keyboard navigation and ARIA compliance

**Additional UI Dependencies:**
- `react-day-picker` for calendar components
- `cmdk` for command palette patterns
- `embla-carousel-react` for carousel functionality
- `class-variance-authority` for component variant typing
- `tailwind-merge` and `clsx` for className composition

### Data Processing

**Papa Parse:**
- CSV parsing for Google Sheets data
- Handles quoted fields and special characters
- Transforms CSV rows to JSON event objects

### Development Tools

**Replit Integrations:**
- `@replit/vite-plugin-runtime-error-modal` - Error overlay
- `@replit/vite-plugin-cartographer` - Code navigation
- `@replit/vite-plugin-dev-banner` - Development indicator

**Type Checking & Build:**
- TypeScript with strict mode enabled
- ESBuild for server bundling
- Vite for client bundling
- Path aliases: `@/` (client), `@shared/` (shared types)