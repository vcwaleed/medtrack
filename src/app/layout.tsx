import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/layout/ServiceWorkerRegister";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { OfflineBanner, Splash, Toast } from "@/components/layout/AppChrome";

export const metadata: Metadata = {
  title: "MedTrack Hospital — Book Appointments & Lab Tests",
  description:
    "MedTrack Hospital Lahore: DHA, Gulberg, Johar Town and Bahria Town branches. Book doctor appointments and lab tests from your phone.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "MedTrack" },
};

export const viewport: Viewport = {
  themeColor: "#062A33",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Mobile PWA shell: fixed 430px app column, centered on larger screens */}
        <div className="relative mx-auto min-h-dvh w-full max-w-[430px] bg-surface shadow-[0_0_60px_rgba(6,42,51,0.25)] ring-1 ring-teal-900/10">
          <Splash />
          <OfflineBanner />
          <Header />
          <main className="pb-28">{children}</main>
          <BottomNav />
          <Toast />
        </div>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
