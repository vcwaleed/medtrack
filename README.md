# MedTrack

A modern, mobile-first **Medical Progressive Web App (PWA)** for booking doctor
appointments and diagnostic lab tests, built for patients in Islamabad, Pakistan.

> **Status:** Frontend/UI phase only. All doctors, clinics, prices and bookings are
> realistic mock data stored on the device. The backend (accounts, real availability,
> payments, notifications) will be added in a later phase.

## Features

- **Hero & quick actions** — greeting, location pill, search bar with quick actions
  (Book Blood Test, Find Cardiologist, Emergency Clinic) and Book Appointment /
  Book Lab Test calls to action.
- **Clinics & Labs Near You** — stylized map preview with tappable pins, facility cards
  with distance, open/closed status, ratings and services, plus filter chips
  (All, Hospitals, Diagnostic Labs, 24/7 Clinics) and Google Maps directions links.
- **Doctor profiles** — swipeable carousel on mobile, grid on desktop. Specialty,
  experience, rating, PKR consultation fee and next available slot, with favorite hearts.
- **Favorite & nearby services** — CBC, MRI, dental checkup, home sample collection,
  physiotherapy, vaccination and more, with PKR price estimates and report turnaround.
- **Booking flow** — bottom-sheet/modal to choose date, time slot and visit type
  (In-Person vs Video for doctors, Visit Lab vs Home Collection for tests), with an
  instant confirmation toast. Bookings appear in **My Bookings** and can be cancelled.
- **Search & filters** — the hero search filters locations, doctors and services live.
- **PWA** — installable (install banner with `beforeinstallprompt` handling), web app
  manifest, service worker with offline fallback page, offline status banner, and a
  brief splash/loading animation on first load.
- **Persistence** — favorites and bookings are saved in `localStorage` via Zustand
  `persist`, so they survive reloads and work offline.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 + TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- [Zustand](https://zustand.docs.pmnd.rs) for state management (with `persist`)
- [Lucide](https://lucide.dev) icons
- Hand-rolled service worker (`public/sw.js`) + `public/manifest.webmanifest`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. To try the production/PWA build:

```bash
npm run build
npm run start
```

Other scripts: `npm run lint`.

## Project structure

```text
src/
  app/            # layout, landing page, global styles
  components/
    layout/       # header, mobile bottom nav, splash/toast/install/offline chrome
    sections/     # hero, locations, doctors, services, bookings & profile
    ui/           # booking modal, shared UI helpers
  data/mock.ts    # mock doctors, facilities and services (PKR, Islamabad)
  store/          # Zustand store (favorites, bookings, search, UI state)
  types/          # shared TypeScript types
  lib/            # formatting + scroll helpers
public/
  manifest.webmanifest, sw.js, offline.html, icon.svg
```

## Design

Crisp white (`#FFFFFF`) and soft slate (`#F8FAFC`) surfaces, calming medical teal
(`#0D9488`) primary with sky (`#0284C7`) secondary, high-contrast dark text
(`#0F172A`), rounded cards and soft shadows. Mobile-first with a sticky bottom
navigation (Home, Locations, Doctors, Bookings, Profile); clean dashboard layout
with top navigation on desktop.

## Next steps (backend phase)

- Authentication and patient profiles
- Real doctor/facility data, availability and appointment APIs
- Lab test ordering, reports and payments
- Push notifications for booking reminders and report readiness
