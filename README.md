# VendorSphere — Full-Stack Vendor Directory Marketplace

A production-grade vendor marketplace platform with vibrant orange (#FF6B00) + white aesthetic, rich Framer Motion animations, and anti-gravity UI feel.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS v3 + Framer Motion |
| State | Zustand + React Router DOM |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Real-time | Socket.io |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Auth | JWT + bcrypt |
| Notifications | React Hot Toast |
| Icons | Lucide React |

## Quick Start

### 1. Install dependencies

```bash
# Root
npm install

# Client
cd client && npm install

# Server
cd server && npm install
```

### 2. Set up environment variables

Copy `.env.example` and fill in your values:
```bash
cp .env.example server/.env
```

Minimum required for dev:
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/vendorsphere
JWT_SECRET=any_random_string
```

### 3. Set up database

```bash
# From server/ directory
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Run dev servers

```bash
# From root (runs both client + server)
npm run dev

# Or individually:
npm run dev:client   # http://localhost:5173
npm run dev:server   # http://localhost:5000
```

## Project Structure

```
vendorsphere/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── animations/     # Framer Motion variants
│       ├── api/            # Axios API layer
│       ├── components/     # All React components
│       │   ├── auth/       # LoginModal, SignupModal
│       │   ├── chat/       # ChatWidget (Socket.io)
│       │   ├── home/       # Hero, Stats, Search, Categories
│       │   ├── layout/     # Navbar, Ticker, Footer, AdsBanner
│       │   ├── products/   # ProductCard
│       │   ├── ui/         # Button, Badge, Modal, Skeleton
│       │   └── vendors/    # VendorCard
│       ├── pages/          # All route pages
│       ├── store/          # Zustand stores
│       ├── types/          # TypeScript interfaces
│       └── utils/          # Mock data, helpers
├── server/                 # Express backend
│   └── src/
│       ├── middleware/     # Auth middleware
│       └── routes/         # API route handlers
└── prisma/
    └── schema.prisma       # Database schema
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, Stats, Categories, Vendors, Products, Features |
| `/vendors` | Vendor Directory with sidebar filters |
| `/vendor/:id` | Vendor Profile — tabs: Products, Reviews, About, Contact |
| `/products` | Product Catalog with search/filter/sort |
| `/compare` | Price Comparison Tool (3-slot, winner detection, confetti) |
| `/dashboard/vendor` | Vendor Dashboard — Overview, Products, Orders, Analytics |
| `/dashboard/customer` | Customer Dashboard — Orders, Wishlist, Profile |
| `*` | 404 Not Found |

## Key Features

- **Anti-gravity animations** — floating orbs, spring physics, stagger grids
- **Price Comparison Tool** — drag slots, auto winner detection, confetti burst
- **Real-time Chat** — Socket.io vendor messaging with typing indicators
- **Live Ticker** — infinite-scroll news bar
- **Stats Counters** — count-up animation on viewport enter
- **Compare Store** — Zustand-persisted, max 3 products
- **Wishlist** — heart-save vendors and products, persisted locally
- **Auth modals** — spring-in Login/Signup with floating labels
- **Vendor Dashboard** — Recharts analytics, order management, product CRUD
- **Customer Dashboard** — Order tracking timeline, wishlist management
- **AdsBanner** — orange-dark ad slots, one filled sponsor card
- **Responsive** — mobile-first, collapsible sidebar, bottom nav

## API Endpoints

```
POST  /api/auth/register
POST  /api/auth/login
GET   /api/auth/me

GET   /api/vendors            ?category&sort&page&verified
GET   /api/vendors/:id
POST  /api/vendors
GET   /api/vendors/:id/products
GET   /api/vendors/:id/reviews

GET   /api/products           ?search&category&sort&page
GET   /api/products/:id
GET   /api/products/compare   ?ids=id1,id2,id3
POST  /api/products

POST  /api/orders
GET   /api/orders
PUT   /api/orders/:id/status

POST  /api/reviews
GET   /api/reviews/:vendorId

GET   /api/conversations
POST  /api/conversations
GET   /api/conversations/:id/messages

GET   /api/ads
```

## Color System

```css
--orange:       #FF6B00   /* Primary CTA, headings, accents */
--orange-light: #FF8C38   /* Hover states */
--orange-pale:  #FFF4EC   /* Card backgrounds, active states */
--orange-deep:  #CC5500   /* Active press state */
--dark:         #1A0A00   /* Headings, dark text */
--off-white:    #FFF9F5   /* Page background */
--gray:         #6B5C52   /* Body text, labels */
--gray-light:   #F5EDE6   /* Borders, subtle BGs */
```

## Fonts

- **Syne** (700/800) — all headings, brand name
- **Outfit** (300/400/500/600) — all body text, labels, UI
