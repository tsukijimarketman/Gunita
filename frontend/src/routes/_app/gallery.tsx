import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Heart, Laugh, Frown, X } from "lucide-react";
import { photos } from "@/lib/mockData";

export const Route = createFileRoute("/_app/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Gunita" },
      { name: "description", content: "Every photo, every moment, in one shared place." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const [active, setActive] = useState<typeof photos[number] | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-12 sm:px-6">
      <header className="mb-8 animate-fade-up">
        <h1 className="font-display text-5xl font-bold text-gradient">Gallery</h1>
        <p className="mt-2 text-muted-foreground">Tap any moment to relive it.</p>
      </header>

      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {[...photos, ...photos].map((p, i) => (
          <button
            key={`${p.id}-${i}`}
            onClick={() => setActive(p)}
            className="group relative block w-full overflow-hidden rounded-3xl shadow-card hover-lift"
          >
            <img
              src={p.src}
              alt={p.caption}
              className="w-full transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-rose/80 via-rose/10 to-transparent p-4 text-left opacity-0 transition-opacity group-hover:opacity-100">
              <p className="font-display text-lg font-bold text-white">{p.caption}</p>
              <div className="mt-2 flex gap-2 text-xs text-white/90">
                <span>❤️ {p.reactions.heart}</span>
                <span>😂 {p.reactions.laugh}</span>
                <span>😢 {p.reactions.cry}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <button className="bg-gradient-rose fixed right-6 bottom-28 z-40 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-glow transition-transform hover:scale-110 active:scale-95">
        <Plus className="h-6 w-6" />
      </button>

      {active && <PhotoModal photo={active} onClose={() => setActive(null)} />}
    </div>
  );
}

function PhotoModal({ photo, onClose }: { photo: typeof photos[number]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-rose/40 p-4 backdrop-blur-md animate-fade-up" onClick={onClose}>
      <div
        className="glass shadow-petal relative w-full max-w-3xl overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card/80 text-foreground shadow-soft hover:scale-110"
        >
          <X className="h-4 w-4" />
        </button>
        <img src={photo.src} alt={photo.caption} className="max-h-[60vh] w-full object-cover" />
        <div className="p-6">
          <p className="text-xs tracking-widest uppercase text-rose">{photo.date}</p>
          <h2 className="font-display mt-1 text-3xl font-bold">{photo.caption}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {photo.tags.map((t) => (
              <span key={t} className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-rose">
                #{t}
              </span>
            ))}
          </div>
          <div className="mt-5 flex gap-2">
            <ReactionBtn icon={Heart} label={photo.reactions.heart} />
            <ReactionBtn icon={Laugh} label={photo.reactions.laugh} />
            <ReactionBtn icon={Frown} label={photo.reactions.cry} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ReactionBtn({ icon: Icon, label }: { icon: typeof Heart; label: number }) {
  return (
    <button className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm shadow-soft transition-transform hover:scale-105">
      <Icon className="h-4 w-4 text-rose" />
      <span className="font-semibold">{label}</span>
    </button>
  );
}
