import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { photos } from "@/lib/mockData";

export const Route = createFileRoute("/_app/storybook")({
  head: () => ({
    meta: [
      { title: "Storybook — Gunita" },
      { name: "description", content: "Flip through your shared chapters." },
    ],
  }),
  component: Storybook,
});

const pages = [
  { left: photos[0], right: { caption: "Where it all began", body: "The first time the world held still — your hand, the sea, and a sky learning new colors." } },
  { left: { caption: "Anniversary", body: "Two whole years. A thousand small forevers stitched between." }, right: photos[1] },
  { left: photos[2], right: { caption: "Spring in pink", body: "We laughed under petals that fell like soft applause." } },
  { left: { caption: "A small surprise", body: "Wrapped in pink ribbon — but really, it was just my heart." }, right: photos[3] },
  { left: photos[4], right: { caption: "Quiet sunsets", body: "The mountains went silver. You went golden. I went home." } },
];

function Storybook() {
  const [i, setI] = useState(0);
  const page = pages[i];

  return (
    <div className="bg-gradient-dawn min-h-screen px-4 pt-24 pb-32">
      <Link to="/albums" className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
        <ArrowLeft className="h-4 w-4" /> Back to albums
      </Link>

      <div className="mx-auto max-w-5xl">
        <div className="glass shadow-petal relative grid overflow-hidden rounded-3xl md:grid-cols-2" style={{ minHeight: 520 }}>
          <PageSide content={page.left} side="left" />
          <div className="hidden bg-border/40 md:block" style={{ width: 1 }} />
          <PageSide content={page.right} side="right" />

          <button
            onClick={() => setI((p) => Math.max(0, p - 1))}
            disabled={i === 0}
            className="absolute top-1/2 -left-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-card text-rose shadow-petal transition-transform hover:scale-110 disabled:opacity-40"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={() => setI((p) => Math.min(pages.length - 1, p + 1))}
            disabled={i === pages.length - 1}
            className="absolute top-1/2 -right-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-card text-rose shadow-petal transition-transform hover:scale-110 disabled:opacity-40"
          >
            <ChevronRight />
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Page {i + 1} of {pages.length}
        </p>
      </div>
    </div>
  );
}

type Side = { caption: string; body?: string; src?: string };

function PageSide({ content, side }: { content: Side | (typeof photos)[number]; side: "left" | "right" }) {
  const isImage = "src" in content;
  return (
    <div
      key={`${side}-${(content as Side).caption}`}
      className={`relative flex min-h-[280px] flex-col p-8 animate-fade-up ${
        side === "left" ? "rounded-l-3xl" : "rounded-r-3xl"
      }`}
    >
      {isImage ? (
        <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl shadow-card">
          <img src={(content as typeof photos[number]).src} alt={content.caption} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-rose/80 to-transparent p-4">
            <p className="font-display text-2xl font-bold text-white">{content.caption}</p>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-center">
          <p className="text-xs tracking-widest uppercase text-rose">a chapter</p>
          <h2 className="font-display mt-2 text-4xl font-bold leading-tight">{content.caption}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{(content as Side).body}</p>
        </div>
      )}
    </div>
  );
}
