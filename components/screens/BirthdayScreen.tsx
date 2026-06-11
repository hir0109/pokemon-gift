"use client";

import { motion } from "framer-motion";
import { Screen } from "../Screen";
import { Pokeball } from "../Pokeball";

export function BirthdayScreen({
  name,
  onStart,
}: {
  name: string;
  onStart: () => void;
}) {
  return (
    <Screen>
      <motion.div
        className="flex flex-col items-center gap-6 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
      >
        <Pokeball size={92} spinning className="anim-float" />

        <div className="space-y-2">
          <motion.h1
            className="font-display text-4xl leading-tight text-cream text-stroke-ink"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            Joyeux anniversaire
            <br />
            <span className="gold-text text-5xl">{name} !</span>
          </motion.h1>
          <motion.p
            className="font-body text-lg text-cream/85"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Tu as gagné une vraie{" "}
            <span className="font-extrabold text-pokered-light">
              carte Pokémon
            </span>{" "}
            pour ta collection. 🎉
          </motion.p>
          <motion.p
            className="font-body text-base text-cream/70"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            Mais son budget… c&apos;est{" "}
            <span className="font-extrabold text-gold">le jeu</span> qui le
            décide.
          </motion.p>
        </div>

        <motion.button
          type="button"
          onClick={onStart}
          className="anim-glow rounded-2xl px-10 py-4 font-display text-2xl tracking-wide text-ink active:translate-y-0.5"
          style={{
            background: "linear-gradient(180deg,#ffe88a,#ffd23f 55%,#f5a623)",
            border: "3px solid #1a0e10",
          }}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.75 }}
        >
          C&apos;est parti →
        </motion.button>
      </motion.div>
    </Screen>
  );
}
