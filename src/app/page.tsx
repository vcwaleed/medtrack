import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { InstallBanner, OfflineBanner, Splash, Toast } from "@/components/layout/AppChrome";
import { Hero } from "@/components/sections/Hero";
import { Locations } from "@/components/sections/Locations";
import { Doctors } from "@/components/sections/Doctors";
import { Services } from "@/components/sections/Services";
import { BookingsProfile } from "@/components/sections/BookingsProfile";
import { BookingModal } from "@/components/ui/BookingModal";

export default function HomePage() {
  return (
    <div className="min-h-dvh pb-28 lg:pb-0">
      <Splash />
      <OfflineBanner />
      <Header />
      <main>
        <Hero />
        <InstallBanner />
        <Locations />
        <Doctors />
        <Services />
        <BookingsProfile />
      </main>
      <footer className="relative overflow-hidden bg-deep text-teal-50/75">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-mint/15 blur-3xl"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-3 px-4 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <span className="text-base font-extrabold tracking-tight text-white">
              Med<span className="text-mint">Track</span>
            </span>{" "}
            — doctors &amp; lab tests, booked in minutes.
          </p>
          <p>Frontend demo with mock data. Backend and real bookings come next.</p>
        </div>
      </footer>
      <BottomNav />
      <BookingModal />
      <Toast />
    </div>
  );
}
