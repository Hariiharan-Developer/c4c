# C4C – Care for Car

Production-ready, SEO-optimised customer-facing landing page for **C4C – Care for Car**, a doorstep car wash and detailing service. Built with Next.js (App Router), TypeScript (strict), Tailwind CSS, `react-hook-form`, `zod`, and `lucide-react`.

## Getting Started

1. Copy `.env.example` to `.env.local` and update your live site URL and WhatsApp number:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Editing Content, Stats, Colours & Images

All business content, numbers, colours, and image paths live in `src/assets/` so you never need to edit UI components:

- **Business Info & Contacts (`src/assets/config/site.ts`)**: Phone number, WhatsApp number, email, address, working hours, social links, and SEO defaults.
- **Brand Colours (`src/assets/config/theme.ts`)**: Single source of truth for `primary`, `secondary`, `navy`, `background`, `card`, `lightBlue`, `heading`, `body`, and `whatsapp`.
- **Stats & Counters (`src/assets/data/stats.ts`)**: Update `Happy Customers`, `Litres of Water Saved`, `Cars Washed`, `Areas Served`, `Years of Service`, or `Average Rating`. Every strip, hero chip, and about card updates automatically.
- **Vehicles, Services, Pricing, Process, Requirements, Areas, FAQs & Nav (`src/assets/data/*.ts`)**: Edit packages, rates, service areas, and copy directly in TypeScript objects.
- **Reviews (`src/assets/data/reviews.ts` & `src/lib/reviews.ts`)**: Currently reads from local data via an adapter pattern; swap `activeAdapter` in `src/lib/reviews.ts` to connect Google Business/Places reviews later.
- **Images, Logo & Favicon (`src/assets/images/index.ts` & `public/`)**:
  - Replace `public/logo.svg` with your final logo.
  - Place real photos inside `public/images/` and set their paths in `src/assets/images/index.ts`. Any empty path automatically displays `<ImagePlaceholder />`.
  - Update `src/app/icon.tsx` or add `public/favicon.ico` for the browser favicon.
