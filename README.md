# AB Developer Portfolio

A multi-page Next.js portfolio for Afzal Bashir with a custom AB brand mark, a persistent dark/light theme switch, responsive navigation, project/service pages, motion-based reveal components, and contact-by-email draft flow.

## Requirements
- Node.js 20.9 or newer (recommended for Next.js 15)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Pages
- `/` Home
- `/services` Services
- `/work` Selected work
- `/about` About
- `/contact` Contact

## Before publishing
1. Add Afzal's approved professional portrait to `public/` and replace the AB portrait placeholder in `app/about/page.tsx` and the hero visual as desired. The two supplied reference images are portfolio screenshots, not a personal portrait, so no generated face is used as a substitute.
2. Replace `YOUR_EMAIL@example.com` in `app/contact/page.tsx` with the real contact email. The current form opens the visitor's email app; it does not submit to a server.
3. Keep project labels/statuses accurate. The featured projects currently distinguish in-development, group-project and concept work; no invented client counts, testimonials or delivery metrics are used.
4. Add real project screenshots only for work that can be publicly shown.

## Theme
The site opens in dark mode by default. The navigation theme switch toggles the full interface between dark and light palettes and stores the preference in local storage.
