"use client";

import { motion } from "framer-motion";
import { Screen } from "../Screen";
import { CONFIG } from "@/lib/config";

const RULES = [
  {
    icon: "🔵",
    title: "Pokéball = ça monte",
    body: "Tu pars de 0€. Chaque Pokéball dénichée fait grimper ta cagnotte.",
  },
  {
    icon: "🚀",
    title: "Team Rocket = ça baisse",
    body: "Certaines cartes te volent une partie de ta cagnotte. Aïe, mais on continue.",
  },
  {
    icon: "💥",
    title: `${CONFIG.voltorbs} Voltorbs = boom`,
    body: `Tombe sur un Voltorb et tu perds TOUT. Plus tu creuses, plus le risque grimpe.`,
  },
  {
    icon: "💰",
    title: `Encaisse (jackpot ${CONFIG.maxAmount}€)`,
    body: "Arrête-toi au bon moment : ton montant devient ton budget carte. Une seule partie !",
  },
];

export function RulesScreen({ onPlay }: { onPlay: () => void }) {
  return (
    <Screen>
      <h2 className="font-display text-3xl text-cream text-stroke-ink">
        La règle du jeu
      </h2>

      <div className="flex w-full flex-col gap-3">
        {RULES.map((r, i) => (
          <motion.div
            key={r.title}
            className="flex items-start gap-3 rounded-2xl bg-black/25 p-4 ring-1 ring-white/10"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * i }}
          >
            <span className="text-3xl leading-none">{r.icon}</span>
            <div>
              <p className="font-display text-base tracking-wide text-gold">
                {r.title}
              </p>
              <p className="font-body text-sm text-cream/75">{r.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        type="button"
        onClick={onPlay}
        className="anim-glow w-full rounded-2xl px-6 py-4 font-display text-2xl tracking-wide text-ink active:translate-y-0.5"
        style={{
          background: "linear-gradient(180deg,#ffe88a,#ffd23f 55%,#f5a623)",
          border: "3px solid #1a0e10",
        }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        Lancer la partie
      </motion.button>
    </Screen>
  );
}
