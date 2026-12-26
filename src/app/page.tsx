import { InstallBanner } from "@/components/layout/AppChrome";
import { HomeSections } from "@/components/sections/HomeSections";

export default function HomePage() {
  return (
    <>
      <HomeSections />
      <InstallBanner />
      <footer className="px-4 pb-2 pt-8 text-center text-[12px] leading-relaxed text-slate-400">
        <span className="text-sm font-extrabold tracking-tight text-ink">
          Med<span className="text-brand">Track</span> Hospital
        </span>
        <br />
        DHA · Gulberg · Johar Town · Bahria Town, Lahore
        <br />
        Frontend demo with mock data. Backend comes next.
      </footer>
    </>
  );
}
