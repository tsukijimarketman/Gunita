import { createFileRoute, Link } from "@tanstack/react-router";
import { albums } from "@/lib/mockData";

export const Route = createFileRoute("/_app/albums")({
  head: () => ({
    meta: [
      { title: "Albums — Gunita" },
      { name: "description", content: "Curated chapters of your story together." },
    ],
  }),
  component: Albums,
});

function Albums() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-12 sm:px-6">
      <header className="mb-8 animate-fade-up">
        <h1 className="font-display text-5xl font-bold text-gradient">Albums</h1>
        <p className="mt-2 text-muted-foreground">Each one is a chapter of us.</p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {albums.map((a, i) => (
          <Link
            key={a.id}
            to="/storybook"
            className="group relative block overflow-hidden rounded-3xl shadow-petal hover-lift animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img src={a.cover} alt={a.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
            </div>
            <div className={`absolute inset-0 bg-gradient-to-t ${a.accent} opacity-30 mix-blend-multiply`} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-rose/90 via-rose/40 to-transparent p-6 text-white">
              <p className="text-xs tracking-widest uppercase opacity-80">{a.count} memories</p>
              <h2 className="font-display mt-1 text-3xl font-bold">{a.title}</h2>
            </div>
            <div className="glass absolute top-4 right-4 rounded-full px-3 py-1.5 text-xs font-semibold text-rose">
              Open book →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
