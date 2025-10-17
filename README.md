# Artegena - Paint & Wine Events Landing Page

A mobile-first event landing page for Artegena Paint & Wine nights in Cartagena, featuring live Google Sheets integration as a CMS.

## Features

- **Mobile-First Design** - Optimized for mobile with progressive enhancement for desktop
- **Live Google Sheets CMS** - Manage events without redeploying
- **Horizontal Event Carousel** - Touch-swipe enabled with snap scrolling
- **Swipeable Image Galleries** - Each event card has its own image slider
- **Stripe-Ready Booking** - Modal with form validation (payment integration TODO)
- **WhatsApp Integration** - Quick contact links with pre-filled messages
- **WCAG AA Compliant** - Semantic HTML, keyboard navigation, proper contrast
- **SEO Optimized** - Meta tags, Open Graph, and Schema.org structured data

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Google Sheets (CMS)

#### Create Your Google Sheet

1. Create a new Google Sheet
2. Add the following columns as the **exact** header row:
   ```
   id, status, title, dateISO, durationMins, location, priceUSD, capacity, spotsLeft, images, rating, reviewsCount, whatsapp
   ```

3. Add your event data. Example row:
   ```
   evt_01, live, "Paint & Wine – Luna Rosa", 2025-10-20T19:00:00-05:00, 120, "Getsemaní, Cartagena", 25, 16, 9, "/images/luna1.jpg|/images/luna2.jpg|/images/luna3.jpg", 4.9, 128, 573001234567
   ```

#### Publish the Sheet

1. Go to **File → Share → Publish to web**
2. Choose **Entire Document** and **CSV** format
3. Click **Publish**
4. Copy the URL - it will look like:
   ```
   https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j/edit#gid=0
   ```

5. Extract the **SHEET_ID** (the long alphanumeric string) and **GID** (the number after `gid=`)

#### Set Environment Variables

Add to your Replit Secrets (or `.env` file):

```
VITE_SHEET_ID=your_sheet_id_here
VITE_SHEET_GID=0
```

### 3. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5000`

## Data Schema

### Event Fields

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| id | string | Unique event identifier | evt_01 |
| status | string | Event status: live, draft, archived | live |
| title | string | Event name | Paint & Wine – Caribbean Sunset |
| dateISO | string | ISO 8601 date with timezone | 2025-10-20T19:00:00-05:00 |
| durationMins | number | Duration in minutes | 120 |
| location | string | Venue location | Getsemaní, Cartagena |
| priceUSD | number | Price in USD | 25 |
| capacity | number | Maximum attendees | 16 |
| spotsLeft | number | Available spots | 9 |
| images | string | Pipe-separated image URLs | /img1.jpg\|/img2.jpg |
| rating | number | Average rating (0-5) | 4.9 |
| reviewsCount | number | Number of reviews | 128 |
| whatsapp | string | WhatsApp number | 573001234567 |

**Important Notes:**
- Only events with `status === "live"` AND `spotsLeft > 0` are displayed
- Events with `spotsLeft <= 0` are automatically filtered out and hidden
- Events with `spotsLeft <= 3` show "Only X left!" warning badge

## Future Stripe Integration (TODO)

### Current Implementation

The Reserve modal currently:
1. Collects user info (name, email, WhatsApp, guests)
2. Validates input
3. Shows toast: "Payment coming soon (Stripe/Wompi)"
4. Logs payload to console

### Stripe Integration Steps

1. **Backend Endpoint** - Create `/api/create-checkout-session`:
   ```javascript
   // TODO: Implement Stripe Checkout session creation
   const session = await stripe.checkout.sessions.create({
     payment_method_types: ['card'],
     line_items: [{
       price_data: {
         currency: 'usd',
         product_data: { name: event.title },
         unit_amount: event.priceUSD * 100,
       },
       quantity: guests,
     }],
     metadata: {
       eventId: event.id,
       quantity: guests,
       customerEmail: email,
       customerName: name,
     },
     mode: 'payment',
     success_url: `${YOUR_DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
     cancel_url: `${YOUR_DOMAIN}/events`,
   });
   
   // Return session.url to frontend
   ```

2. **Frontend Update** - Modify `handleCheckout` in ReserveModal:
   ```javascript
   // TODO: Replace mock with actual Stripe redirect
   const response = await fetch('/api/create-checkout-session', {
     method: 'POST',
     body: JSON.stringify(payload),
   });
   const { url } = await response.json();
   window.location.href = url; // Redirect to Stripe
   ```

### Automated Inventory Management (Zapier/Make)

After Stripe integration, automate `spotsLeft` updates:

#### Option 1: Zapier

1. **Trigger**: Stripe - New Successful Payment
   - Event: `checkout.session.completed`

2. **Action**: Google Sheets - Update Spreadsheet Row
   - Search for row where Column A (id) = `metadata.eventId`
   - Update Column I (spotsLeft) = `current_value - metadata.quantity`

#### Option 2: Make.com (Integromat)

1. Add Stripe webhook module
2. Filter for `checkout.session.completed` events
3. Use Google Sheets "Search Rows" module (find by event ID)
4. Calculate: `spotsLeft - session.metadata.quantity`
5. Update the row with new spotsLeft value

#### Option 3: Custom Webhook (Advanced)

Create endpoint that receives Stripe webhook:
```javascript
// server/routes.ts
app.post('/api/stripe-webhook', async (req, res) => {
  const event = req.body;
  
  if (event.type === 'checkout.session.completed') {
    const { eventId, quantity } = event.data.object.metadata;
    
    // TODO: Update Google Sheet via Sheets API
    // Find row by eventId, decrement spotsLeft by quantity
  }
  
  res.json({ received: true });
});
```

**Why This Works**: The UI fetches fresh CSV data on every page load, so inventory updates reflect immediately without code changes.

## Deployment

To publish the application:

1. Ensure all Replit Secrets are configured
2. Use Replit's built-in deployment feature
3. Your app will be live at `https://your-repl.replit.app`

## WhatsApp Quick Links

Each event card includes a WhatsApp button that opens a chat with:
```
Hi! I'm interested in "[Event Title]" on [Formatted Date].
```

Default number: `573001234567` (configurable per event in the sheet)

## Accessibility Features

- Semantic HTML elements (`<nav>`, `<main>`, `<section>`)
- Alt text for all images
- Keyboard-operable carousel controls
- WCAG AA color contrast ratios
- Focus states on all interactive elements
- ARIA labels where needed

## License

© 2025 Artegena. All rights reserved.
