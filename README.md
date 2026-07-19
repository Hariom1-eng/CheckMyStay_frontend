<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c57dd7b8-56b3-40f1-bc46-cd60ac40365f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

---

# StayRate AI — Frontend scaffold

This workspace has been extended with a premium front-end scaffold for "StayRate AI" — a Hotel Review & Rating Platform.

Key notes

- Frontend-only: All data is mock and located under `src/data`. No backend or authentication has been added.
- API isolation: UI consumes `src/api/*` service files. To integrate a Spring Boot backend later, replace the mock returns with axios calls inside these service files.

Quick start for the frontend UI

```bash
npm install
# If you need extra dependencies mentioned in the project add:
# npm install framer-motion @tanstack/react-query lucide-react axios
npm run dev
```

Files added

- `src/data/mockData.ts` — realistic mock hotels, users, ratings and testimonials
- `src/api/*.ts` — `hotelService`, `ratingService`, `userService` (contain TODO placeholders)
- `src/components/*` — Navbar, Hero, SearchBar, HotelCard, Footer, ThemeToggle, Skeletons
- `src/pages/*` — Home, Hotels, HotelDetails, Reviews, Favorites, Profile, NotFound
- `src/layouts/MainLayout.tsx` — page wrapper
- `src/hooks/useTheme.ts` — theme persistence helper

Backend integration

Open any file in `src/api` and replace the mock returns with `axios.get(...)` to the desired microservice endpoint (examples are left as TODO comments).

Design

- Dark theme with glassmorphism and gradient accents
- Responsive and ready for future features (carousel, search suggestions, animations)

If you'd like, I can:
- Add Tailwind config and example images
- Install and pin the exact dependencies in `package.json`
- Wire React Query mutations and optimistic updates for the review form

