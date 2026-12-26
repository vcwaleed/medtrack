"use client";

import { useMedTrackStore } from "@/store/useMedTrackStore";
import { FavoriteButton } from "./shared";

export function DoctorFavorite({ slug, name }: { slug: string; name: string }) {
  const favorite = useMedTrackStore((s) => s.favoriteDoctorSlugs.includes(slug));
  const toggle = useMedTrackStore((s) => s.toggleFavoriteDoctor);
  return (
    <FavoriteButton
      active={favorite}
      label={`${favorite ? "Remove" : "Save"} ${name}`}
      onToggle={() => toggle(slug)}
    />
  );
}
