# Royal Heritage Indian Wedding Invitation Website

Responsive widescreen + mobile wedding invitation built with **React, TypeScript, Vite, Tailwind CSS, GSAP ScrollTrigger, Lenis, HTML5 Canvas**, and custom AI-generated + vector Rajasthani heritage art.

## Quick Customization

1. **Couple, Ceremonies, Venue & Photos:** Edit [`src/data/wedding.ts`](./src/data/wedding.ts).
2. **Audio:** Replace `public/audio/ambience.mp3` with your custom couple soundtrack (keep `public/audio/gate_bells.mp3` for the door-opening chimes).
3. **Couple Photos:** Replace `public/art/groom_portrait.webp`, `bride_portrait.webp`, and `gallery_1.webp`–`gallery_4.webp` with real photographs.
4. **Live RSVP Persistence:** Set `rsvpEndpointUrl` in `src/data/wedding.ts` to a Google Apps Script Web App URL or Supabase REST endpoint (falls back gracefully to `localStorage` in demo mode).

## Personalized Guest Links

Append query parameters when sharing on WhatsApp:

- `https://your-site.com/?guest=Vikram+%26+Priya+Ji&guests=2`
- Pre-populates the cover plaque, Hero welcome line, and RSVP guest name/count.

## Commands

```bash
npm install
npm run dev
npm run build
```
