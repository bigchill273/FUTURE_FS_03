# Blaze Addis — Restaurant, Cafe & Bakery (`ብሌዝ አዲስ`)

An installable, mobile-first Progressive Web App (PWA) and interactive ordering storefront for **Blaze Addis**, located at **24 Kebele, Megenagna** (near the New Adey Ababa Stadium), Addis Ababa, Ethiopia.

Designed to showcase Blaze Addis's full kitchen under one roof—from daily 100% teff injera and traditional Habeshan platters to wood-fired pizzas, flame-seared burgers, and fresh morning patisserie—paired with live dish customization, offline menu caching, and an instant order workflow.

---

## Screenshots

### Desktop Storefront (`1440×900`)
![Blaze Addis Desktop Storefront](./docs/screenshots/desktop-storefront.png)

### Interactive Dish Customizer & Sticky Order Rail
![Blaze Addis Dish Customizer and Order Sidebar](./docs/screenshots/desktop-customizer-order.png)

### Mobile PWA & Bottom-Sheet Cart (`390×844`)

| Mobile Home & Bottom Navigation | Slide-Up Order Bottom Sheet |
| :---: | :---: |
| <img src="./docs/screenshots/mobile-home.png" alt="Blaze Addis Mobile PWA Home" width="300" /> | <img src="./docs/screenshots/mobile-order-sheet.png" alt="Blaze Addis Mobile Order Bottom Sheet" width="300" /> |

---

## Key Features

- **Bilingual Full Menu (38 Dishes · English & Amharic)**
  - Browse across 8 culinary categories: **Habeshan**, **Fasting**, **Breakfast**, **Pizza**, **Burgers**, **Fish & Chicken**, **Pasta & Wraps**, and **Bakery & Cakes**.
  - Filter with live search in both English and Amharic script (`ብሌዝ ስፔሻል`), toggle **Fasting / Vegan** dishes, and sort by featured items, price, or kitchen prep time.
- **Interactive Dish Customizer ("Build Your Plate")**
  - Switch between signature dishes or click **Customize** on any menu card to adjust portion sizes/styles (e.g., Single vs. Sharing platter, `12"` vs. `16"` Family pizza, `1Kg` vs. `2Kg` Torta cake).
  - Add compatible kitchen sides and extras (`100% Teff Injera`, `Mozzarella Cheese`, `Pure Ethiopian Honey`, `Crispy French Fries`, `House Chili Sauce`, etc.) with real-time `Birr` price recalculation.
- **Persistent Order Cart & Checkout**
  - Cart items and fulfillment preferences persist automatically in `localStorage`.
  - Toggle between **Pickup (Free)** at 24 Kebele and **Addis Delivery** (`Birr 80.00`, automatically waived on orders of `Birr 1,200.00` or more).
  - Supports promo codes (`BLAZE10` for 10% off, `ADDIS50` for Birr 50 off orders of `Birr 400.00+`), Ethiopian phone number validation, delivery neighborhood notes, and order confirmation receipts.
- **Installable Mobile Progressive Web App (PWA)**
  - Configured with `vite-plugin-pwa` (`standalone` display mode, custom forest-green `#112A22` & warm-stone `#FAF8F5` splash theme, `192×192`, `512×512`, `maskable`, and `180×180` Apple touch icons).
  - Workbox service worker precaches application bundles and culinary imagery for offline browsing, paired with a non-intrusive offline status toast.
  - Built-in **Get App** prompt handles Chromium `beforeinstallprompt` installation and displays guided **Add to Home Screen** steps for iOS Safari.
  - Dedicated mobile thumb-navigation bar (`Home`, `Build`, `Menu`, `Order` with live cart badge) and slide-up bottom-sheet order drawer.
- **Lounge, Events & Direct Kitchen Access**
  - Highlights Blaze Addis's 60+ guest celebration lounge, custom Torta cakes, guest testimonials, direct click-to-call buttons (`+251 704 404 115` / `+251 933 232 425`), and TikTok link (`@blaze_addis`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19, TypeScript |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Animations** | Motion (`motion/react`) |
| **Icons** | Lucide React (`lucide-react`) |
| **PWA & Offline** | `vite-plugin-pwa` + Workbox (`autoUpdate`) |
| **Testing** | Node.js built-in test runner (`node:test`) via `tsx` |
| **CI/CD** | GitHub Actions + GitHub Pages (`bun`) |

---

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml             # Automated GitHub Pages build & deploy workflow
├── docs/
│   └── screenshots/               # Desktop & mobile UI captures for documentation
├── public/
│   ├── apple-touch-icon.png       # 180×180 iOS home screen icon
│   ├── icon.svg                   # Brand vector icon
│   ├── pwa-192x192.png            # Standard PWA icon (192×192)
│   ├── pwa-512x512.png            # Standard PWA icon (512×512)
│   └── pwa-maskable-512x512.png   # Safe-zone padded maskable Android icon
├── src/
│   ├── assets/images/             # Culinary & bakery photography assets
│   ├── components/
│   │   ├── AboutAndCatering.tsx   # Story, 60+ guest lounge highlights, reviews & direct call CTA
│   │   ├── DishImage.tsx          # Responsive dish imagery wrapper
│   │   ├── DishSpotlight.tsx      # Interactive "Build Your Plate" customizer & pairings
│   │   ├── Footer.tsx             # Megenagna location, hours, phone links & TikTok
│   │   ├── Header.tsx             # Sticky storefront header + mobile PWA install trigger
│   │   ├── HeroSection.tsx        # Split hero showcase & kitchen pillars
│   │   ├── MenuExplorer.tsx       # Category tabs, bilingual search, fasting toggle & menu grid
│   │   ├── MobileBottomNav.tsx    # Mobile 4-tab fixed thumb navigation
│   │   ├── OfflineIndicator.tsx   # Connectivity status toast when offline
│   │   ├── OrderSidebar.tsx       # Sticky order summary (desktop) & slide-up sheet (mobile)
│   │   └── PWAInstallButton.tsx   # Chromium prompt & iOS Safari installation guide modal
│   ├── data/
│   │   ├── blazeImages.ts         # Image asset registry
│   │   └── blazeMenu.ts           # Full 38-dish catalog, variants, extras, reviews & venue info
│   ├── hooks/
│   │   ├── useOnlineStatus.ts     # Browser online/offline event listener hook
│   │   └── usePWAInstall.ts       # beforeinstallprompt, standalone & iOS detection hook
│   ├── utils/
│   │   ├── orderMath.ts           # Pure filtering, pricing, promo code & validation helpers
│   │   └── orderMath.test.ts      # Unit tests for order math and validation
│   ├── App.tsx                    # Main storefront shell & persisted cart state
│   ├── index.css                  # Tailwind CSS v4 entry & theme tokens
│   └── main.tsx                   # App entry point & service worker registration
├── index.html                     # SEO, OpenGraph & PWA head tags
├── pitch.md                       # Business proposal & problem statement for Blaze Addis
├── package.json
├── tsconfig.json
└── vite.config.ts                 # Vite, Tailwind, React dedupe, PWA & GitHub Pages base config
```

---

## Getting Started

### Prerequisites

- **Bun** (recommended, matches CI) or **Node.js 20+**

### Installation & Local Development

```bash
# 1. Install dependencies
bun install
# or: npm install

# 2. Start the development server (port 3000)
bun run dev
# or: npm run dev
```

Because `vite.config.ts` sets `base: '/FUTURE_FS_03/'` for GitHub Pages deployment, open the local preview at:

```text
http://localhost:3000/FUTURE_FS_03/
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `bun run dev` | Starts the Vite dev server on `http://0.0.0.0:3000` |
| `bun run build` | Builds the production bundle and service worker into `dist/` |
| `bun run preview` | Previews the production build locally |
| `bun run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npx tsx --test src/utils/orderMath.test.ts` | Runs unit tests for filtering, pricing, promos, and form validation |

---

## Deployment

Deployed through github pages as https://bigchill273.github.io/FUTURE_FS_03/