"use client";

import { motion } from "framer-motion";
import { Screen } from "../Screen";
import { CONFIG } from "@/lib/config";

const STEPS = [
  {
    n: 1,
    title: "Choisis ta carte",
    body: "Trouve la carte Pokémon de tes rêves dont le prix ne dépasse pas ton budget.",
  },
  {
    n: 2,
    title: "Envoie-moi le lien",
    body: "Copie le lien de l'annonce (Cardmarket, eBay, boutique…) et envoie-le moi.",
  },
  {
    n: 3,
    title: "Je l'achète 🎁",
    body: "Je te la commande direct. Elle est à toi, joyeux anniversaire !",
  },
];

export function InstructionsScreen({ amount }: { amount: number }) {
  return (
    <Screen>
      <div className="text-center">
        <p className="font-display text-sm tracking-[0.25em] text-cream/60">
          TON BUDGET CARTE
        </p>
        <p className="gold-text font-display text-6xl leading-none">
          {amount}
          {CONFIG.currency}
        </p>
      </div>

      <div className="flex w-full flex-col gap-3">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.n}
            className="flex items-start gap-4 rounded-2xl bg-black/25 p-4 ring-1 ring-white/10"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-lg text-ink"
              style={{ background: "linear-gradient(180deg,#ffd23f,#f5a623)" }}
            >
              {s.n}
            </span>
            <div>
              <p className="font-display text-base tracking-wide text-gold">
                {s.title}
              </p>
              <p className="font-body text-sm text-cream/75">{s.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.a
        href={CONFIG.contact.href}
        target="_blank"
        rel="noreferrer"
        className="anim-glow w-full rounded-2xl px-6 py-4 text-center font-display text-xl tracking-wide text-ink active:translate-y-0.5"
        style={{
          background: "linear-gradient(180deg,#ffe88a,#ffd23f 55%,#f5a623)",
          border: "3px solid #1a0e10",
        }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        💬 {CONFIG.contact.label}
      </motion.a>

      <p className="text-center font-body text-xs text-cream/45">
        Astuce : une carte ≤ {amount}
        {CONFIG.currency} et le tour est joué.
      </p>
    </Screen>
  );
}
