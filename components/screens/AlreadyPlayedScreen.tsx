"use client";

import { motion } from "framer-motion";
import { Screen } from "../Screen";
import { Pokeball } from "../Pokeball";
import { CONFIG } from "@/lib/config";

export function AlreadyPlayedScreen({
  amount,
  onSeeInstructions,
}: {
  amount: number;
  onSeeInstructions: () => void;
}) {
  return (
    <Screen>
      <motion.div
        className="flex flex-col items-center gap-4 text-center"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Pokeball size={80} className="anim-float" />
        <h2 className="font-display text-3xl text-cream text-stroke-ink">
          Tu as déjà joué !
        </h2>
        <p className="max-w-xs font-body text-cream/80">
          Pas de seconde chance, fripon 😏. Ton budget carte est figé :
        </p>
        <p className="gold-text font-display text-7xl leading-none">
          {amount}
          {CONFIG.currency}
        </p>
      </motion.div>

      <motion.button
        type="button"
        onClick={onSeeInstructions}
        className="anim-glow w-full rounded-2xl px-6 py-4 font-display text-xl tracking-wide text-ink active:translate-y-0.5"
        style={{
          background: "linear-gradient(180deg,#ffe88a,#ffd23f 55%,#f5a623)",
          border: "3px solid #1a0e10",
        }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Comment récupérer ma carte →
      </motion.button>
    </Screen>
  );
}
