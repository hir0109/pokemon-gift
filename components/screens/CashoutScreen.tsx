"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Screen } from "../Screen";
import { CONFIG } from "@/lib/config";

function burst() {
  const colors = ["#ffd23f", "#ee1515", "#fff7ee", "#f5a623"];
  confetti({ particleCount: 140, spread: 80, origin: { y: 0.55 }, colors });
  window.setTimeout(
    () =>
      confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.6 }, colors }),
    180
  );
  window.setTimeout(
    () =>
      confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.6 }, colors }),
    320
  );
}

export function CashoutScreen({
  amount,
  busted,
  jackpot,
  onNext,
}: {
  amount: number; // montant final (filet d'anniversaire déjà appliqué)
  busted: boolean;
  jackpot: boolean;
  onNext: () => void;
}) {
  // Sur un bust : 1er temps = regret, 2e temps = surprise d'anniversaire.
  const [phase, setPhase] = useState<"regret" | "final">(
    busted ? "regret" : "final"
  );

  useEffect(() => {
    if (phase === "final") {
      burst();
      return;
    }
    const t = window.setTimeout(() => setPhase("final"), 1700);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (busted && phase === "regret") {
    return (
      <Screen>
        <motion.div
          className="flex flex-col items-center gap-4 text-center"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <motion.span
            className="text-7xl"
            animate={{ rotate: [0, -12, 12, -8, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 0.6 }}
          >
            💥
          </motion.span>
          <h2 className="font-display text-3xl text-loss text-stroke-ink">
            Tout a explosé…
          </h2>
          <p className="font-body text-cream/70">
            Les Voltorbs ont eu ta cagnotte. Aïe.
          </p>
        </motion.div>
      </Screen>
    );
  }

  const headline = jackpot
    ? "🏆 JACKPOT MAXIMUM !"
    : busted
    ? "🎂 Mais c'est ton anniv !"
    : "🔥 Bien joué !";

  const sub = busted
    ? "Pas question de repartir les mains vides le jour de ton anniversaire. Cadeau du chef :"
    : "Voilà ton budget pour ta carte Pokémon. À toi de choisir la perle de ta collection.";

  return (
    <Screen>
      <motion.div
        className="flex flex-col items-center gap-3 text-center"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
      >
        <p className="font-display text-sm tracking-[0.3em] text-cream/60">
          {busted ? "FILET DE SÉCURITÉ" : "PARTIE TERMINÉE"}
        </p>

        <motion.div
          initial={{ rotate: -8, scale: 0.8 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 12, delay: 0.1 }}
        >
          <span className="gold-text font-display text-8xl leading-none tabular-nums">
            {amount}
          </span>
          <span className="gold-text font-display text-4xl">
            {CONFIG.currency}
          </span>
        </motion.div>

        <h2 className="font-display text-2xl text-cream text-stroke-ink">
          {headline}
        </h2>
        <p className="max-w-xs font-body text-base text-cream/80">{sub}</p>
      </motion.div>

      <motion.button
        type="button"
        onClick={onNext}
        className="anim-glow w-full rounded-2xl px-6 py-4 font-display text-xl tracking-wide text-ink active:translate-y-0.5"
        style={{
          background: "linear-gradient(180deg,#ffe88a,#ffd23f 55%,#f5a623)",
          border: "3px solid #1a0e10",
        }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Et maintenant ? →
      </motion.button>
    </Screen>
  );
}
