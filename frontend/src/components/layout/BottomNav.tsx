import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Image, BookHeart, Sparkles, NotebookPen, User, Menu, X, Gift, Megaphone, type LucideIcon } from "lucide-react";

type NavItem = { to: string; label: string; icon: LucideIcon; primary?: boolean };

const items: NavItem[] = [
  { to: "/gallery", label: "Gallery", icon: Image },
  { to: "/albums", label: "Albums", icon: BookHeart },
  { to: "/dashboard", label: "Home", icon: Sparkles, primary: true },
  { to: "/notes", label: "Notes", icon: NotebookPen },
  { to: "/profile", label: "Profile", icon: User },
];

const moreItems: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/surprises", label: "Surprises", icon: Gift },
  { to: "/announcements", label: "News", icon: Megaphone },
];

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop secondary nav (top-right) */}
      <div className="fixed top-4 right-4 z-40 hidden gap-2 md:flex">
        {moreItems.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to as any}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all hover:shadow-glow ${
                active
                  ? "bg-gradient-rose text-white shadow-glow border border-white/40"
                  : "glass text-foreground"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Mobile hamburger button (top-right, opposite the Gunita title) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="glass fixed top-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full text-rose shadow-card transition-transform hover:scale-105 active:scale-95 md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile sidebar drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-rose/30 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Drawer */}
        <aside
          className={`glass-dark absolute top-0 right-0 h-full w-72 max-w-[85vw] shadow-petal transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-5">
            <span className="font-display text-2xl font-bold text-gradient">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-rose hover:bg-primary/30"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-2 px-4">
            {moreItems.map((item) => {
              const active = pathname === item.to;
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to as any}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-semibold transition-all ${
                    active
                      ? "bg-gradient-rose text-white shadow-glow"
                      : "bg-white/60 text-foreground hover:bg-primary/15"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="px-5 pt-6">
            <p className="text-xs tracking-widest text-muted-foreground uppercase">Quick jump</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {items
                .filter((i) => !i.primary)
                .map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to as any}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium ${
                        active ? "bg-primary/30 text-rose" : "bg-white/50 text-foreground hover:bg-white/80"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom nav */}
      <nav className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 w-[min(calc(100vw-1rem),28rem)]">
        <div className="glass shadow-petal flex items-end justify-between gap-1 rounded-full p-2">
          {items.map((item) => {
            const active = pathname === item.to || (item.to === "/dashboard" && pathname === "/");
            const Icon = item.icon;
            if (item.primary) {
              return (
                <Link
                  key={item.to}
                  to={item.to as any}
                  className="bg-gradient-rose shadow-glow -mt-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-110 active:scale-95"
                  aria-label={item.label}
                >
                  <Icon className="h-6 w-6" />
                </Link>
              );
            }
            return (
              <Link
                key={item.to}
                to={item.to as any}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-full px-2 py-2 text-[10px] font-medium transition-colors sm:text-xs ${
                  active ? "text-rose" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "fill-primary/30" : ""}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
