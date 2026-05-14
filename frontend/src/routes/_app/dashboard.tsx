import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload, BookHeart, Gift, Calendar, ChevronRight } from "lucide-react";
import { photos, events, announcements } from "@/lib/mockData";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Home — Gunita" },
      { name: "description", content: "Today's memory, upcoming dates, and your latest highlights." },
    ],
  }),
  component: Dashboard,
});

function getGreeting(date: Date) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function formatDate(date: Date) {
  return date.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
}

function Dashboard() {
  const [greeting, setGreeting] = useState("Hello");
  const [dateString, setDateString] = useState("Today");

  useEffect(() => {
    const now = new Date();
    setGreeting(getGreeting(now));
    setDateString(formatDate(now));
  }, []);

  const featured = photos[0];
  const highlights = photos.slice(1);
  const pinned = announcements.find((a) => a.pinned) ?? announcements[0];

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-12 sm:px-6">
      <header className="mb-8 animate-fade-up">
        <p className="text-sm tracking-wide text-muted-foreground uppercase">
          {dateString}
        </p>
        <h1 className="font-display text-5xl font-bold text-gradient sm:text-6xl">
          {greeting} ❤️
        </h1>
        <p className="mt-2 text-muted-foreground">Here's a little piece of us today.</p>
      </header>

      {/* Quick actions */}
      <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
        <ActionCard icon={Upload} label="Upload Photo" tint="from-primary to-blush" />
        <ActionCard icon={BookHeart} label="Create Album" tint="from-accent to-primary" />
        <ActionCard icon={Gift} label="Open Surprise" tint="from-peach to-rose" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today in Memory */}
        <section className="lg:col-span-2 animate-fade-up" style={{ animationDelay: "60ms" }}>
          <SectionTitle title="Today in Memory" link="/gallery" />
          <div className="group relative overflow-hidden rounded-3xl shadow-petal hover-lift">
            <img
              src={featured.src}
              alt={featured.caption}
              className="h-105 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              width={1024}
              height={1024}
            />
            <div className="absolute inset-0 bg-linear-to-t from-rose/80 via-rose/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <p className="text-xs tracking-widest uppercase opacity-80">{featured.date}</p>
              <p className="font-display mt-2 text-3xl font-bold sm:text-4xl">{featured.caption}</p>
              <div className="mt-3 flex gap-2">
                {featured.tags.map((t) => (
                  <span key={t} className="glass rounded-full px-3 py-1 text-xs text-white">#{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Side column */}
        <div className="space-y-6">
          <section className="animate-fade-up" style={{ animationDelay: "120ms" }}>
            <SectionTitle title="Upcoming" />
            <div className="glass rounded-3xl p-2 shadow-card">
              {events.map((e, i) => (
                <div
                  key={e.id}
                  className={`flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-primary/10 ${
                    i !== events.length - 1 ? "border-b border-border/50" : ""
                  }`}
                >
                  <div className="bg-gradient-sunset flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-soft">
                    {e.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{e.title}</p>
                    <p className="text-xs text-muted-foreground">{e.date}</p>
                  </div>
                  <span className="rounded-full bg-primary/20 px-2.5 py-1 text-xs font-semibold text-rose">
                    {e.days}d
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="animate-fade-up" style={{ animationDelay: "180ms" }}>
            <SectionTitle title="Latest Note" link="/announcements" />
            <Link
              to="/announcements"
              className="block rounded-3xl bg-gradient-romance p-[1.5px] shadow-card hover-lift"
            >
              <div className="rounded-3xl bg-card p-5">
                <p className="text-xs tracking-wider text-rose uppercase">{pinned.date}</p>
                <p className="mt-1 font-display text-xl font-bold">{pinned.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{pinned.body}</p>
              </div>
            </Link>
          </section>
        </div>
      </div>

      {/* Highlights carousel */}
      <section className="mt-10 animate-fade-up" style={{ animationDelay: "220ms" }}>
        <SectionTitle title="Memory Highlights" link="/gallery" />
        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {highlights.map((p) => (
            <div key={p.id} className="group relative w-64 shrink-0 overflow-hidden rounded-3xl shadow-card hover-lift">
              <img src={p.src} alt={p.caption} className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-110" width={512} height={512} loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-rose/90 to-transparent p-4 text-white">
                <p className="text-xs opacity-80">{p.date}</p>
                <p className="mt-1 line-clamp-1 font-semibold">{p.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionTitle({ title, link }: { title: string; link?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      {link && (
        <Link to={link as any} className="flex items-center gap-1 text-sm font-semibold text-rose hover:gap-2 transition-all">
          See all <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function ActionCard({ icon: Icon, label, tint }: { icon: typeof Upload; label: string; tint: string }) {
  return (
    <button
      className={`group bg-linear-to-br ${tint} hover:shadow-glow flex flex-col items-center justify-center gap-2 rounded-3xl p-5 text-white shadow-card transition-all hover:scale-[1.03] active:scale-95`}
    >
      <Icon className="h-6 w-6 transition-transform group-hover:-rotate-6" />
      <span className="text-xs font-semibold sm:text-sm">{label}</span>
    </button>
  );
}
