import { createFileRoute, Link, Outlet, redirect } from "@tanstack/react-router";
import { BottomNav } from "@/components/layout/BottomNav";

export const Route = createFileRoute("/_app")({
  beforeLoad: () => {
    if (typeof window !== "undefined") {
      const token = window.localStorage.getItem("gunita_token");
      if (!token) throw redirect({ to: "/login" });
    }
  },
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="relative min-h-screen pb-32">
      <Link
        to={"/dashboard" as any}
        className="fixed top-4 left-4 z-40 flex items-center gap-2 font-display text-xl font-bold text-gradient sm:text-2xl"
      >
        <span className="bg-gradient-rose flex h-8 w-8 items-center justify-center rounded-full text-white shadow-glow sm:h-9 sm:w-9">
          ♥
        </span>
        Gunita
      </Link>
      <Outlet />
      <BottomNav />
    </div>
  );
}
