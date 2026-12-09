import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const TestLight = lazy(() => import("@/components/village/TestLight"));

export const Route = createFileRoute("/test-light")({
  ssr: false,
  component: () => (
    <Suspense fallback={<div>Chargement…</div>}>
      <TestLight />
    </Suspense>
  ),
});