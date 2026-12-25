"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CheckCircle2, Download, HeartPulse, WifiOff, X } from "lucide-react";
import { useMedTrackStore } from "@/store/useMedTrackStore";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function Splash() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-deep" aria-hidden="true">
      <div className="flex flex-col items-center gap-4">
        <span className="animate-splash grid h-20 w-20 place-items-center rounded-[1.75rem] bg-gradient-to-br from-brand to-mint text-white shadow-lg shadow-mint/30">
          <HeartPulse className="h-10 w-10" />
        </span>
        <p className="text-2xl font-extrabold tracking-tight text-white">Med<span className="text-mint">Track</span></p>
        <div className="w-44 space-y-2">
          <div className="skeleton h-2.5 rounded-full" />
          <div className="skeleton mx-auto h-2.5 w-2/3 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function Toast() {
  const toast = useMedTrackStore((s) => s.toast);
  const clearToast = useMedTrackStore((s) => s.clearToast);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(clearToast, 3600);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);
  if (!toast) return null;
  return (
    <div className="fixed inset-x-4 bottom-28 z-[60] mx-auto flex max-w-md items-start gap-3 rounded-3xl bg-deep px-4 py-3.5 ring-1 ring-white/10 text-sm font-medium text-white shadow-xl animate-toast lg:bottom-8">
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
      <p className="flex-1 leading-snug">{toast}</p>
      <button onClick={clearToast} aria-label="Dismiss" className="text-slate-400 transition hover:text-white">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

const subscribeOnline = (onChange: () => void) => {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
};

export function OfflineBanner() {
  const offline = useSyncExternalStore(
    subscribeOnline,
    () => !navigator.onLine,
    () => false,
  );
  if (!offline) return null;
  return (
    <div className="flex items-center justify-center gap-2 bg-amber-50 px-4 py-2 text-center text-xs font-semibold text-amber-800">
      <WifiOff className="h-4 w-4" />
      You are offline — favorites and bookings saved on this device are still available.
    </div>
  );
}

export function InstallBanner() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissedLocal, setDismissedLocal] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const dismissed =
    !mounted ||
    dismissedLocal ||
    localStorage.getItem("medtrack-install-dismissed") === "1";
  const showToast = useMedTrackStore((s) => s.showToast);

  useEffect(() => {
    const handler = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (dismissed) return null;

  const dismiss = () => {
    localStorage.setItem("medtrack-install-dismissed", "1");
    setDismissedLocal(true);
  };

  const install = async () => {
    if (!promptEvent) {
      showToast("To install: open your browser menu and tap “Add to Home Screen”.");
      return;
    }
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === "accepted") dismiss();
    setPromptEvent(null);
  };

  return (
    <div className="mx-auto mt-4 flex max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
      <div className="flex w-full items-center gap-3 card-shadow rounded-3xl bg-white/85 ring-1 ring-teal-900/5 backdrop-blur px-4 py-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-mint-soft text-brand-dark">
          <Download className="h-5 w-5" />
        </span>
        <p className="flex-1 text-sm leading-snug text-slate-700">
          <span className="font-extrabold text-ink">Install MedTrack</span>
          <span className="hidden sm:inline">
            {" "}for faster booking and offline access to your appointments.
          </span>
          
        </p>
        <button
          onClick={install}
          className="shrink-0 rounded-full bg-deep px-4 py-2 text-sm font-extrabold text-white shadow-md shadow-deep/20 transition hover:bg-brand active:scale-[0.98]"
        >
          Install App
        </button>
        <button onClick={dismiss} aria-label="Dismiss install banner" className="shrink-0 text-slate-400 transition hover:text-slate-700">
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
