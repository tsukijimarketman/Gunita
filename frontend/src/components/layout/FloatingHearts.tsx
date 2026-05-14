import { Heart } from "lucide-react";

const hearts = Array.from({ length: 14 });

export function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((_, i) => {
        const left = (i * 7.3) % 100;
        const delay = (i * 1.3) % 12;
        const size = 12 + ((i * 5) % 24);
        const opacity = 0.25 + ((i * 0.1) % 0.4);
        const colors = ["text-primary", "text-accent", "text-rose"];
        const color = colors[i % colors.length];
        return (
          <Heart
            key={i}
            className={`absolute animate-float-heart ${color} fill-current`}
            style={{
              left: `${left}%`,
              bottom: "-10%",
              width: size,
              height: size,
              opacity,
              animationDelay: `${delay}s`,
              animationDuration: `${10 + (i % 6)}s`,
            }}
          />
        );
      })}
    </div>
  );
}
