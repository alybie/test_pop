import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/components/popop/Game";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pop'Op — ton petit compagnon virtuel" },
      { name: "description", content: "Choisis ton œuf, fais éclore ton Pop'Op et prends soin de lui dans un univers doux et chaleureux." },
      { property: "og:title", content: "Pop'Op — ton petit compagnon virtuel" },
      { property: "og:description", content: "Choisis ton œuf, fais éclore ton Pop'Op et prends soin de lui." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Game />;
}
