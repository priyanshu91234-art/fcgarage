# FC Garage Wraps — Premium Automotive Website

A high-converting, production-ready Next.js website for FC Garage Wraps — Delhi's premier automotive wrap studio.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Bebas Neue (display) + Outfit (body)

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | High-converting landing page with hero, services, before/after, gallery, testimonials, urgency CTA |
| Services | `/services` | Expandable service cards with pricing, benefits, and booking CTA |
| Gallery | `/gallery` | Filterable image grid with lightbox modal |
| Appointment | `/appointment` | 3-step booking form with confirmation |
| Contact | `/contact` | Quick quote form + Instagram DM CTA + studio info |

---

## Getting Started

### 1. Unzip the project

```bash
unzip fc-garage-wraps.zip
cd fc-garage-wraps
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment on Vercel

### Option A — Deploy via GitHub (Recommended)

#### Step 1: Push to GitHub

```bash
# Initialize git repo
git init
git add .
git commit -m "Initial commit: FC Garage Wraps website"

# Create a new repo on GitHub (github.com/new), then:
git remote add origin https://github.com/YOUR_USERNAME/fc-garage-wraps.git
git branch -M main
git push -u origin main
```

#### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub login)
2. Click **"Add New Project"**
3. Import your `fc-garage-wraps` repository
4. Vercel auto-detects Next.js — no config needed
5. Click **"Deploy"**
6. Your site is live in ~60 seconds at a `.vercel.app` URL

#### Step 3: Add custom domain (optional)

1. In Vercel dashboard → your project → Settings → Domains
2. Add `fcgaragewraps.com` (or your domain)
3. Update your domain's DNS to point to Vercel

---

### Option B — Deploy via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts. Your site deploys instantly.

---

## Customisation Guide

### Update contact details
Edit these files:
- `components/ui/Navbar.tsx` — nav links
- `components/ui/Footer.tsx` — phone, email, address, hours
- `app/contact/page.tsx` — contact form sidebar info

### Update pricing
- `app/services/page.tsx` — `services` array, `price` field

### Add real images
Replace Unsplash URLs with your own images in:
- `components/sections/HeroSection.tsx`
- `components/sections/GalleryPreviewSection.tsx`
- `app/gallery/page.tsx`
- `app/services/page.tsx`

Store images in `/public/images/` and reference as `/images/your-image.jpg`.

### Connect form to backend
The forms currently show a success state on submit. To connect them:
- Use [Formspree](https://formspree.io) (easiest, no backend)
- Or use a Next.js API route at `app/api/contact/route.ts`
- Or integrate with your CRM / WhatsApp Business API

### Add Google Analytics
Add your GA4 tracking ID in `app/layout.tsx`.

---

## Performance Notes

- Images are loaded from Unsplash CDN via Next.js Image Optimization
- Framer Motion is lazily loaded
- Fonts are loaded via Google Fonts with `display=swap`
- All animations respect `prefers-reduced-motion` via Framer Motion's defaults

---

## License

Built exclusively for FC Garage Wraps. All rights reserved.
