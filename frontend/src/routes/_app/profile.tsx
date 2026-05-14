import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Bell, Moon, Heart, LogOut, Shield, Palette } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Gunita" },
      { name: "description", content: "Your shared space, your way." },
    ],
  }),
  component: Profile,
});

function Profile() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pt-24 pb-12 sm:px-6">
      <div className="glass shadow-petal animate-fade-up overflow-hidden rounded-3xl">
        <div className="bg-gradient-romance h-32" />
        <div className="px-6 pb-6">
          <div className="-mt-12 flex items-end gap-4">
            <div className="bg-gradient-rose flex h-24 w-24 items-center justify-center rounded-3xl text-3xl font-bold text-white shadow-petal ring-4 ring-card">
              M&L
            </div>
            <div className="pb-2">
              <h1 className="font-display text-3xl font-bold">Maya & Leo</h1>
              <p className="text-sm text-muted-foreground">Together since June 14, 2024 ❤️</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Stat label="Memories" value="248" />
            <Stat label="Albums" value="12" />
            <Stat label="Notes" value="37" />
          </div>
        </div>
      </div>

      <h2 className="font-display mt-8 mb-3 text-2xl font-bold">Settings</h2>
      <div className="glass overflow-hidden rounded-3xl shadow-card">
        <SettingRow icon={Palette} title="Theme" hint="Pink dream" />
        <SettingRow icon={Moon} title="Dark mode" hint="Off" />
        <SettingRow icon={Bell} title="Notifications" hint="On" />
        <SettingRow icon={Heart} title="Anniversary reminders" hint="On" />
        <SettingRow icon={Shield} title="Privacy" hint="Just us two" />
      </div>

      <button
        onClick={handleLogout}
        className="hover:shadow-glow mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-card py-4 font-semibold text-rose shadow-card transition-all hover:scale-[1.01]"
      >
        <LogOut className="h-4 w-4" /> Sign out
      </button>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-primary/10 p-4 text-center">
      <p className="font-display text-2xl font-bold text-rose">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function SettingRow({ icon: Icon, title, hint }: { icon: typeof Bell; title: string; hint: string }) {
  return (
    <button className="flex w-full items-center gap-3 border-b border-border/50 p-4 text-left transition-colors last:border-0 hover:bg-primary/10">
      <div className="bg-gradient-sunset flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-soft">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <p className="font-semibold">{title}</p>
      </div>
      <span className="text-sm text-muted-foreground">{hint}</span>
    </button>
  );
}
