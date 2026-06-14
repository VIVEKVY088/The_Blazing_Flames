# 🔥 The Blazing Flames — Restaurant Website

A world-class, cinematic full-stack restaurant website for **The Blazing Flames**, a premium dine-in restaurant in Jaipur, Rajasthan. Built with luxury aesthetics, heavy animations, and conversion-focused design.

## ✨ Features

### 🎨 Frontend
- **React 19 + TypeScript + Vite** — Modern, fast development
- **React Router v6** — Client-side routing with lazy loading
- **Framer Motion** — Page transitions, section entrances, hover effects
- **GSAP + ScrollTrigger** — Scroll-based cinematic animations, parallax, counters
- **Tailwind CSS + Shadcn/UI** — Utility-first styling with custom design system
- **React Hook Form + Zod** — Form validation
- **TanStack Query** — Server state management & caching
- **React Hot Toast** — Toast notifications
- **React Helmet Async** — SEO meta tags, Open Graph, JSON-LD
- **SwiperJS** — Carousels & sliders

### 🖥 Backend
- **Node.js + Express.js** — REST API
- **MongoDB + Mongoose** — Database with indexing
- **JWT Authentication** — Admin panel security
- **Multer + Cloudinary** — Image upload & optimization
- **Rate Limiting + Helmet + Compression** — Security & performance

### 📋 Pages & Sections
1. **Sticky Navbar** — Glassmorphism, mobile drawer, scroll progress bar
2. **Hero Section** — GSAP timeline, gold particles, spotlight effect, parallax
3. **About Section** — Animated stat counters, story blocks, split layout
4. **Signature Menu** — Category tabs, grid showcase, popularity badges
5. **Reviews Wall** — Star ratings, animated cards, skeleton loading
6. **Reservation Section** — Form with validation, MongoDB persistence
7. **Full Menu Page** — Search, filter, sort, lazy images
8. **Contact Section** — Google Maps embed, services listing
9. **Admin Dashboard** — Overview stats, menu manager, reservations table, reviews
10. **Footer** — 4-column layout with social links, contact info

### 🎬 Animations
- GSAP hero timeline (8-step sequence)
- Floating gold particles
- Spotlight glow effect
- Animated stat counters (scroll-triggered)
- Horizontal scroll menu sections
- Scroll progress bar
- Floating reservation FAB button
- Staggered entrance animations
- Card hover effects
- Skeleton loaders
- Custom cursor with glow trail (desktop)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd blazing-flames
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables**

   Copy `.env.example` to `.env` in the server directory:
   ```bash
   cd ../server
   cp .env.example .env
   ```

   Edit `.env` with your credentials:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/blazing-flames
   JWT_SECRET=your-super-secret-key
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ADMIN_EMAIL=admin@blazingflames.com
   ADMIN_PASSWORD=admin123
   ```

5. **Start the server**
   ```bash
   cd server
   npm run dev
   ```

6. **Start the client** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```

7. **Open the website**
   - Frontend: http://localhost:5173
   - Admin Panel: http://localhost:5173/admin
   - API: http://localhost:5000/api

## 📁 Project Structure

```
blazing-flames/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/            # Shadcn UI components
│   │   │   ├── layout/        # Navbar, Footer
│   │   │   └── sections/      # Hero, About, Menu, Reviews, etc.
│   │   ├── pages/
│   │   │   ├── Home.tsx       # Landing page with all sections
│   │   │   ├── Menu.tsx       # Full menu with search/filter
│   │   │   └── admin/         # Login + Dashboard
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/               # API client, utils, validators
│   │   ├── types/             # TypeScript interfaces
│   │   └── animations/        # GSAP + Framer Motion configs
│   └── vite.config.ts
│
└── server/                    # Express backend
    ├── src/
    │   ├── controllers/       # Route handlers
    │   ├── models/            # Mongoose schemas
    │   ├── routes/            # Express routes
    │   └── middleware/        # Auth, upload
    └── .env.example
```

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/login | No | Admin login |
| GET | /api/menu | No | Get all menu items |
| POST | /api/menu | Yes | Create menu item |
| PUT | /api/menu/:id | Yes | Update menu item |
| DELETE | /api/menu/:id | Yes | Delete menu item |
| POST | /api/reservations | No | Create reservation |
| GET | /api/reservations | Yes | Get all reservations |
| PATCH | /api/reservations/:id/status | Yes | Update reservation status |
| GET | /api/reviews | No | Get all reviews |
| POST | /api/reviews | No | Create review |
| DELETE | /api/reviews/:id | Yes | Delete review |

## 🛠 Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP
- **Backend:** Node.js, Express.js, TypeScript
- **Database:** MongoDB, Mongoose
- **Auth:** JWT, bcryptjs
- **Storage:** Cloudinary, Multer
- **Forms:** React Hook Form, Zod

## 📄 License

MIT License

---

Built with ❤️ for The Blazing Flames — Where Every Meal Becomes a Memory