import { createFileRoute, redirect } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { levelFromProfileXp } from "@/lib/popop-engine";
import { LoadingScreen } from "@/components/popop/LoadingScreen";

const VillageScene = lazy(() => import("@/components/village_original/VillageScene"));

const SAVE_KEY = "popop-save-v1";

function getProfileLevel(): number {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return 1;
    const save = JSON.parse(raw);
    return levelFromProfileXp(save?.profileXp ?? 0);
  } catch {
    return 1;
  }
}

export const Route = createFileRoute("/village-original")({
  ssr: false,
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    const level = getProfileLevel();
    if (level < 5) {
      throw redirect({ to: "/" });
    }
  },
  head: () => ({
    meta: [
      { title: "Pop'Op — Village (original)" },
      { name: "description", content: "Version originale Base44 du village Pop'Op." },
    ],
  }),
  component: VillagePage,
});

function VillagePage() {
  return (
    <Suspense fallback={<LoadingScreen message="Chargement du village…" />}>
      <VillageScene />
    </Suspense>
  );
}