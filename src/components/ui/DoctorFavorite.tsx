"use client";

import { useMedTrackStore } from "@/store/useMedTrackStore";
import { FavoriteButton } from "./shared";
import { t } from "@/i18n";

export function DoctorFavorite({ slug, name }: { slug: string; name: string }) {
  const favorite = useMedTrackStore((s) => s.favoriteDoctorSlugs.includes(slug));
  const toggle = useMedTrackStore((s) => s.toggleFavoriteDoctor);
  return (
    <FavoriteButton
      active={favorite}
      label={t(favorite ? "common.removeItem" : "common.saveItem", { name })}
      onToggle={() => toggle(slug)}
    />
  );
}
