"use client";

import { motion } from "framer-motion";
import { Screen } from "../Screen";

export function SecondChanceScreen({ onRetry }: { onRetry: () => void }) {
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
        <p className="font-body text-cream/80">
          Les Voltorbs ont eu ta cagnotte. Mais bon…
        </p>
        <p className="font-display text-2xl text-gold">
          🎂 c&apos;est ton anniversaire !
        </p>
        <p className="max-w-xs font-body text-base text-cream/80">
          Cadeau du chef : je t&apos;offre une{" "}
          <span className="font-extrabold text-gold">seconde chance</span>.
          Rejoue le plateau… mais c&apos;est la{" "}
          <span className="font-extrabold text-pokered-light">dernière</span> !
        </p>
      </motion.div>

      <motion.button
        type="button"
        onClick={onRetry}
        className="anim-glow w-full rounded-2xl px-6 py-4 font-display text-xl tracking-wide text-ink active:translate-y-0.5"
        style={{
          background: "linear-gradient(180deg,#ffe88a,#ffd23f 55%,#f5a623)",
          border: "3px solid #1a0e10",
        }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        🔄 Retenter ma chance
      </motion.button>
    </Screen>
  );
}
