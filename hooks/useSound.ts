"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Petits effets sonores synthétisés à la volée (WebAudio) — aucun fichier
 * audio à charger. Débloqués au premier tap (politique mobile). Coupables
 * via le bouton son.
 */
type Sfx = "tap" | "flip" | "gain" | "loss" | "jackpot" | "cash";

export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null);
  const [muted, setMuted] = useState(false);

  const ensureCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      ctxRef.current = new Ctx();
    }
    if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const tone = useCallback(
    (
      ctx: AudioContext,
      freq: number,
      start: number,
      dur: number,
      type: OscillatorType = "sine",
      gain = 0.18
    ) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      g.gain.setValueAtTime(0.0001, ctx.currentTime + start);
      g.gain.exponentialRampToValueAtTime(gain, ctx.currentTime + start + 0.012);
      g.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + start + dur
      );
      osc.connect(g).connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.02);
    },
    []
  );

  const play = useCallback(
    (sfx: Sfx) => {
      if (muted) return;
      const ctx = ensureCtx();
      if (!ctx) return;
      switch (sfx) {
        case "tap":
          tone(ctx, 520, 0, 0.06, "triangle", 0.12);
          break;
        case "flip":
          tone(ctx, 320, 0, 0.05, "square", 0.1);
          tone(ctx, 660, 0.05, 0.07, "square", 0.1);
          break;
        case "gain":
          tone(ctx, 660, 0, 0.1, "triangle");
          tone(ctx, 880, 0.1, 0.14, "triangle");
          break;
        case "loss":
          tone(ctx, 300, 0, 0.16, "sawtooth", 0.16);
          tone(ctx, 180, 0.12, 0.22, "sawtooth", 0.16);
          break;
        case "jackpot":
          [523, 659, 784, 1047].forEach((f, i) =>
            tone(ctx, f, i * 0.09, 0.16, "triangle", 0.2)
          );
          break;
        case "cash":
          [784, 988, 1319].forEach((f, i) =>
            tone(ctx, f, i * 0.08, 0.18, "triangle", 0.22)
          );
          break;
      }
    },
    [ensureCtx, muted, tone]
  );

  // Débloque le contexte audio au premier geste utilisateur.
  useEffect(() => {
    const unlock = () => ensureCtx();
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, [ensureCtx]);

  return { play, muted, toggleMute: () => setMuted((m) => !m) };
}
