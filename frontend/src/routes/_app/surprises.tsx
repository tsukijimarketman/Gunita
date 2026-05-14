import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Sparkles } from "lucide-react";
import { surprises } from "@/lib/mockData";

export const Route = createFileRoute("/_app/surprises")({
  head: () => ({
    meta: [
      { title: "Surprises — Gunita" },
      { name: "description", content: "Tiny moments wrapped just for you." },
    ],
  }),
  component: Surprises,
});

function Surprises() {
  const [opened, setOpened] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-12 sm:px-6">
      <header className="mb-8 animate-fade-up">
        <h1 className="font-display text-5xl font-bold text-gradient">Surprises</h1>
        <p className="mt-2 text-muted-foreground">Tap a card. Some are sealed for later.</p>
      </header>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
        {surprises.map((s, i) => (
          <button
            key={s.id}
            onClick={() => !s.locked && setOpened(s.id)}
            className={`group relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br ${s.color} p-6 text-left text-white shadow-petal hover-lift animate-fade-up`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(1_0_0/0.4),transparent_60%)]" />
            <div className="relative flex h-full flex-col justify-between">
              <span className="text-5xl drop-shadow-lg transition-transform group-hover:scale-110 group-hover:-rotate-6">
                {s.emoji}
              </span>
              <div>
                <p className="font-display text-xl font-bold">{s.title}</p>
                <p className="mt-1 text-xs opacity-80">
                  {s.locked ? "Sealed for later" : "Tap to open"}
                </p>
              </div>
            </div>
            {s.locked && (
              <div className="glass absolute top-3 right-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-rose">
                <Lock className="h-3 w-3" /> Locked
              </div>
            )}
          </button>
        ))}
      </div>

      {opened && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-rose/40 p-4 backdrop-blur-md animate-fade-up"
          onClick={() => setOpened(null)}
        >
          <div className="glass shadow-petal max-w-md rounded-3xl p-10 text-center" onClick={(e) => e.stopPropagation()}>
            <Sparkles className="mx-auto h-10 w-10 text-rose animate-pulse-soft" />
            <h2 className="font-display mt-4 text-3xl font-bold text-gradient">A little something</h2>
            <p className="mt-3 text-muted-foreground">
              You opened it 💖 — confetti would go here in real life. Imagine it. Hear the laughter.
            </p>
            <button onClick={() => setOpened(null)} className="bg-gradient-rose mt-6 rounded-full px-6 py-2.5 font-semibold text-white shadow-glow">
              Close softly
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
