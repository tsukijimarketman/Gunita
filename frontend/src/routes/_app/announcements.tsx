import { createFileRoute } from "@tanstack/react-router";
import { Pin } from "lucide-react";
import { announcements } from "@/lib/mockData";

export const Route = createFileRoute("/_app/announcements")({
  head: () => ({
    meta: [
      { title: "Announcements — Gunita" },
      { name: "description", content: "Little messages and reminders for the two of you." },
    ],
  }),
  component: Announcements,
});

function Announcements() {
  const pinned = announcements.filter((a) => a.pinned);
  const rest = announcements.filter((a) => !a.pinned);

  return (
    <div className="mx-auto max-w-3xl px-4 pt-24 pb-12 sm:px-6">
      <header className="mb-8 animate-fade-up">
        <h1 className="font-display text-5xl font-bold text-gradient">Announcements</h1>
        <p className="mt-2 text-muted-foreground">Soft updates, gentle reminders.</p>
      </header>

      {pinned.length > 0 && (
        <section className="mb-6 animate-fade-up">
          {pinned.map((a) => (
            <div key={a.id} className="bg-gradient-romance shadow-petal rounded-3xl p-[1.5px]">
              <div className="rounded-3xl bg-card p-6">
                <div className="flex items-center gap-2 text-rose">
                  <Pin className="h-4 w-4 fill-current" />
                  <span className="text-xs font-bold tracking-widest uppercase">Pinned</span>
                </div>
                <h2 className="font-display mt-2 text-3xl font-bold">{a.title}</h2>
                <p className="mt-2 text-foreground/80">{a.body}</p>
                <p className="mt-3 text-xs text-muted-foreground">{a.date}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="space-y-3">
        {rest.map((a, i) => (
          <div
            key={a.id}
            className="glass shadow-card animate-fade-up rounded-2xl p-5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold">{a.title}</h3>
              <span className="text-xs text-muted-foreground">{a.date}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
