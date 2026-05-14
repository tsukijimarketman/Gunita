import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, Heart } from "lucide-react";
import { FloatingHearts } from "@/components/layout/FloatingHearts";
import { useAuth } from "../hooks/useAuth"

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in to Gunita — Your shared memory book" },
      { name: "description", content: "Sign in to Gunita, the digital memory book for couples." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading, error } = useAuth();

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const result = await login(email, password);

    if(result.success){
      navigate({to: "/dashboard"})
    }
  };

  return (
    <div className="bg-gradient-dawn relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <FloatingHearts />
      <div className="bg-gradient-romance absolute -top-40 -right-40 h-96 w-96 rounded-full opacity-40 blur-3xl" />
      <div className="bg-gradient-sunset absolute -bottom-40 -left-40 h-96 w-96 rounded-full opacity-40 blur-3xl" />

      <div className="glass relative z-10 w-full max-w-md rounded-3xl p-8 shadow-petal animate-fade-up sm:p-10">
        <div className="mb-8 text-center">
          <div className="bg-gradient-rose mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl shadow-glow animate-pulse-soft">
            <Heart className="h-8 w-8 fill-white text-white" />
          </div>
          <h1 className="font-display text-4xl font-bold text-gradient">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">Open your shared memory book ❤︎</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-2xl border border-border bg-card/60 py-4 pr-4 pl-12 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
            />
          </div>
          <div className="relative">
            <Lock className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-2xl border border-border bg-card/60 py-4 pr-4 pl-12 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
            />
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-500 rounded-xl p-3 text-sm">
                {error}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-rose hover:shadow-glow w-full rounded-2xl py-4 font-semibold text-white shadow-soft transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
          >
            {loading ? "Opening your book..." : "Open our book ✨"}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            New here?{" "}
            <span className="font-semibold text-rose">Create your love space</span>
          </p>
        </form>
      </div>
    </div>
  );
}
