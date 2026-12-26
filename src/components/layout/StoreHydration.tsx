"use client";

import { useEffect } from "react";
import { useMedTrackStore } from "@/store/useMedTrackStore";

export function StoreHydration() {
  useEffect(() => {
    void useMedTrackStore.persist.rehydrate();
  }, []);

  return null;
}
