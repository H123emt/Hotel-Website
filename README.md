# Stay Now Hotel & Kitchen — Bhubaneswar

A complete, frontend-only React application for **Stay Now Hotel & Kitchen**, a mid-level hotel in Saheed Nagar, Bhubaneswar offering both accommodation and an in-house family restaurant.

> **Positioning:** *"Comfort you can trust, food you'll remember"* — transparent single-price INR (₹) rates, complimentary breakfast on direct bookings, and zero hidden fees.

## Tech Stack
- **React 19** (functional components + hooks)
- **Vite**
- **Tailwind CSS** (utility-first styling with custom warm cream, deep forest green, and terracotta palette)
- **Redux Toolkit + React Redux** (6 domain slices: `booking`, `rooms`, `restaurant`, `offers`, `reviews`, `ui`)
- **React Router v6** (13 pages + dynamic room & blog routes)
- **react-helmet-async** (per-page SEO meta titles & descriptions)
- **lucide-react** (icons)

## Getting Started

1. **Install dependencies**
   ```powershell
   npm install --legacy-peer-deps
   ```

2. **Start the development server**
   ```powershell
   npm run dev
   ```

3. **Build for production**
   ```powershell
   npm run build
   ```

4. **Run ESLint**
   ```powershell
   npm run lint
   ```

## Pages Implemented (13)
- `/` — HomePage (Hero + BookingWidget, trust strip, 3 featured rooms, Stay Now Kitchen teaser, facilities, offers banner, reviews, location teaser)
- `/rooms` — RoomsPage (Redux filter sidebar, room cards, comparison table)
- `/rooms/:slug` — RoomDetailPage (Photo gallery, amenities, pre-filled booking widget, policies)
- `/dining` — DiningPage (Signature dishes, Redux category & dietary filters, table reservation form)
- `/offers` — OffersPage (Direct stay offers pre-filling booking state)
- `/facilities` — FacilitiesPage (Categorized facilities + banquet/event inquiry form)
- `/gallery` — GalleryPage (Redux-filtered tabs + accessible lightbox modal)
- `/location` — LocationPage (Google Maps embed, directions, nearby landmarks, validated contact form)
- `/reviews` — ReviewsPage (Category score bars, Redux sort order, Google review CTA)
- `/about` — AboutPage (Story, team photo, mid-level comfort pillars)
- `/blog` — BlogPage (Local guide & kitchen stories)
- `/blog/:slug` — BlogPostPage (Article layout)
- `/policies` — PoliciesPage (Accessible accordion for cancellation, pricing, privacy, house rules)
