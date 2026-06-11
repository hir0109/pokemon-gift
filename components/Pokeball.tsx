/** Pokéball dessinée en pur CSS — aucune image. */
export function Pokeball({
  size = 64,
  className = "",
  spinning = false,
}: {
  size?: number;
  className?: string;
  spinning?: boolean;
}) {
  return (
    <div
      className={`relative rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background:
          "linear-gradient(#ff4242 0 50%, #fff7ee 50% 100%)",
        boxShadow:
          "inset 0 -6px 12px rgba(0,0,0,0.25), inset 0 6px 10px rgba(255,255,255,0.35), 0 8px 22px -6px rgba(0,0,0,0.6)",
        border: "3px solid #1a0e10",
        animation: spinning ? "spin-slow 6s linear infinite" : undefined,
      }}
    >
      {/* bande équatoriale */}
      <span
        className="absolute left-0 right-0 -translate-y-1/2 bg-ink"
        style={{ top: "50%", height: Math.max(3, size * 0.09) }}
      />
      {/* bouton central */}
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream"
        style={{
          width: size * 0.34,
          height: size * 0.34,
          border: `${Math.max(2, size * 0.05)}px solid #1a0e10`,
          boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.15)",
        }}
      />
    </div>
  );
}
