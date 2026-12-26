# MedTrack Hospital — Mobile PWA

A mobile-first **Progressive Web App (PWA)** for **one hospital with branches**
(MedTrack Hospital, Lahore) for booking doctor appointments and diagnostic
lab tests. The app UI is a fixed **430px mobile column** centered on larger
screens, with a bottom navigation bar like an installed phone app.

Frontend only for now — realistic mock data, no backend yet. Favorites, cart,
bookings and profile are persisted in `localStorage` via Zustand.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** — deep teal-navy / mint / coral healthcare theme
- **Zustand** (persist) for state: cart, bookings, favorites, profile
- **lucide-react** icons, PWA manifest + service worker + offline page

## Pages

| Route | What it does |
| --- | --- |
| `/` | Small banner with search + small booking buttons, categories, 3 branch locations, doctors (circle pictures), 3 treatments |
| `/categories` | All departments (Cardiology, Dental, Eye Care…) → doctors filtered by specialty |
| `/locations` | All 4 branches (DHA, Gulberg, Johar Town, Bahria Town Lahore) with filters |
| `/locations/[slug]` | Branch detail: info, timings, call/directions, doctors at this branch, treatments |
| `/doctors` | All doctors, specialty filter + search (supports `?branch=` and `?specialty=`) |
| `/doctors/[slug]` | Doctor profile: big circle photo, about, branches, schedule, fee |
| `/book/[doctorSlug]` | Appointment booking page: patient details, branch, date, time, visit type, summary |
| `/treatments` | All lab tests/treatments with search and add-to-cart |
| `/cart` | Cart with quantity, totals/discount, patient details, checkout → upcoming booking |
| `/appointments` | My Treatments with **Upcoming / Past** tabs, cancel upcoming |
| `/profile` | Patient profile (editable, saved locally), stats, menu, treatments tabs |

## Structure

```
src/
  app/            Routes (home, locations, doctors, book, cart, profile…)
  components/
    layout/       Header, BottomNav, splash/toast/install/offline chrome
    sections/     Home page sections
    appointments/ Past/Upcoming tabs (shared by profile + appointments)
    ui/           Shared cards (BranchCard, DoctorRow, TreatmentCard) + primitives
  data/mock.ts    Branches, doctors, treatments, past treatments + lookup helpers
  store/          Zustand store (cart, bookings, favorites, profile, toast)
  types/          Shared TypeScript types
  lib/            Formatting + date helpers
```

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Next steps

- Backend API for real branches, doctors, slots and bookings
- Auth / patient accounts, payments, report downloads
- Push notifications for appointment reminders
