import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Mail, X } from "lucide-react";
import { notes } from "@/lib/mockData";

export const Route = createFileRoute("/_app/notes")({
  head: () => ({
    meta: [
      { title: "Notes — Gunita" },
      { name: "description", content: "Letters between you, in your own handwriting of words." },
    ],
  }),
  component: Notes,
});

function Notes() {
  const [open, setOpen] = useState<typeof notes[number] | null>(null);

  return (
    <div className="mx-auto max-w-3xl px-4 pt-24 pb-12 sm:px-6">
      <header className="mb-8 animate-fade-up">
        <h1 className="font-display text-5xl font-bold text-gradient">Love Notes</h1>
        <p className="mt-2 text-muted-foreground">Written slowly, read often.</p>
      </header>

      <div className="space-y-3">
        {notes.map((n, i) => (
          <button
            key={n.id}
            onClick={() => !n.locked && setOpen(n)}
            className="group glass shadow-card hover-lift animate-fade-up flex w-full items-start gap-4 rounded-3xl p-5 text-left"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="bg-gradient-romance flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-soft">
              {n.locked ? <Lock className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display truncate text-xl font-bold">{n.title}</h2>
                <span className="shrink-0 text-xs text-muted-foreground">{n.date}</span>
              </div>
              <p className={`mt-1 text-sm text-muted-foreground ${n.locked ? "blur-sm select-none" : ""}`}>
                {n.preview}
              </p>
              {n.locked && (
                <span className="mt-2 inline-block rounded-full bg-accent/30 px-2.5 py-1 text-xs font-semibold text-rose">
                  Sealed
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-rose/40 p-4 backdrop-blur-md animate-fade-up" onClick={() => setOpen(null)}>
          <div className="glass shadow-petal relative max-w-2xl rounded-3xl p-10" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 shadow-soft hover:scale-110">
              <X className="h-4 w-4" />
            </button>
            <p className="text-xs tracking-widest uppercase text-rose">{open.date}</p>
            <h2 className="font-display mt-2 text-4xl font-bold">{open.title}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/90">
              <p>{open.preview}</p>
              <p>If I could fold each day with you into paper, I'd build a house from it. Roofs of laughter. Walls of small mornings. Windows looking out on every quiet thing we said yes to.</p>
              <p className="font-display text-2xl text-rose">— forever yours</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
