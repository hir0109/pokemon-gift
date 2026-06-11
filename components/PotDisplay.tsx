"use client";

import { useEffect, useRef, useState } from "react";
import { CONFIG } from "@/lib/config";

/** Cagnotte façon machine à sous : compteur animé + jauge 0→200€ avec un
 *  repère jackpot à 150€ (le pot ne dépasse jamais ce repère). */
export function PotDisplay({
  pot,
  safeChance,
}: {
  pot: number;
  safeChance: number;
}) {
  const [display, setDisplay] = useState(pot);
  const fromRef = useRef(pot);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const from = fromRef.current;
    const to = pot;
    if (from === to) {
      fromRef.current = to;
      return;
    }
    const dur = 600;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
      else {
        setDisplay(to);
        fromRef.current = to;
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      fromRef.current = to;
    };
  }, [pot]);

  const pct = Math.min(100, (display / CONFIG.maxAmount) * 100);
  const riskPct = Math.round((1 - safeChance) * 100);
  const hot = safeChance < 0.78;

  return (
    <div className="w-full select-none text-center">
      <p className="font-display text-xs tracking-[0.25em] text-cream/60">
        TA CAGNOTTE
      </p>
      <div className="mt-1 flex items-end justify-center gap-1">
        <span className="gold-text font-display text-6xl leading-none tabular-nums">
          {display}
        </span>
        <span className="gold-text mb-1 font-display text-2xl">
          {CONFIG.currency}
        </span>
      </div>

      {/* jauge 0 → 150€ (jackpot) */}
      <div className="relative mx-auto mt-3 h-3 w-64 max-w-[82vw] overflow-hidden rounded-full bg-black/45 ring-1 ring-white/10">
        <div
          className="h-full rounded-full transition-[width] duration-700 ease-out"
          style={{
            width: `${Math.max(2, pct)}%`,
            background: hot
              ? "linear-gradient(90deg,#ff4242,#ffd23f)"
              : "linear-gradient(90deg,#46e08a,#ffd23f)",
          }}
        />
      </div>
      <div className="mx-auto mt-1 flex w-64 max-w-[82vw] justify-between font-display text-[10px] tracking-wider text-cream/45">
        <span>0€</span>
        <span className="text-gold">🏆 {CONFIG.maxAmount}€ MAX</span>
      </div>

      <p className="mt-3 font-body text-xs">
        <span className="text-cream/55">
          ⚡ {CONFIG.voltorbs} Voltorbs cachés ·{" "}
        </span>
        <span className={hot ? "font-extrabold text-loss" : "font-bold text-gain"}>
          risque {riskPct}%
        </span>
      </p>
    </div>
  );
}
