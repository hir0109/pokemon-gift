"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Screen } from "../Screen";
import { Card } from "../Card";
import { PotDisplay } from "../PotDisplay";
import { CONFIG } from "@/lib/config";
import {
  createGame,
  flip,
  nextSafeChance,
  revealBombs,
  type MinesState,
} from "@/lib/game";

export interface CashoutResult {
  pot: number;
  busted: boolean;
  jackpot: boolean;
}

function vibrate(p: number | number[]) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(p);
    } catch {
      /* noop */
    }
  }
}

export function GameScreen({
  onCashout,
  play,
  lastChance = false,
}: {
  onCashout: (r: CashoutResult) => void;
  play: (s: "flip" | "gain" | "loss" | "jackpot") => void;
  lastChance?: boolean;
}) {
  const [game, setGame] = useState<MinesState>(createGame);
  const [ending, setEnding] = useState(false);
  const timer = useRef<number | null>(null);

  function handleFlip(i: number) {
    if (game.done || ending || game.tiles[i] !== "hidden") return;

    const next = flip(game, i);
    play("flip");

    if (next.busted) {
      setGame({ ...next, tiles: revealBombs(next) }); // montre les 2 Voltorbs
      play("loss");
      vibrate([0, 80, 40, 120]);
      setEnding(true);
      timer.current = window.setTimeout(
        () => onCashout({ pot: 0, busted: true, jackpot: false }),
        1500
      );
      return;
    }

    setGame(next);

    if (next.jackpot) {
      play("jackpot");
      vibrate([0, 40, 40, 80]);
      setEnding(true);
      timer.current = window.setTimeout(
        () => onCashout({ pot: next.pot, busted: false, jackpot: true }),
        1400
      );
    } else if (next.tiles[i] === "rocket") {
      play("loss"); // Team Rocket t'a volé
      vibrate([0, 50, 30, 50]);
    } else {
      play("gain");
      vibrate(35);
    }
  }

  const canCash = game.flips > 0 && !game.done && !ending;
  const safeChance = nextSafeChance(game);

  return (
    <Screen>
      {lastChance && (
        <motion.div
          className="rounded-full px-4 py-1 font-display text-xs tracking-wider text-ink"
          style={{ background: "linear-gradient(180deg,#ffd23f,#f5a623)" }}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          🔄 SECONDE CHANCE · DERNIÈRE TENTATIVE
        </motion.div>
      )}
      <PotDisplay pot={game.pot} safeChance={safeChance} />

      <div className="grid w-full grid-cols-4 gap-2.5">
        {game.tiles.map((tile, i) => (
          <Card
            key={i}
            index={i}
            tile={tile}
            value={game.values[i]}
            disabled={ending || game.done}
            onClick={() => handleFlip(i)}
          />
        ))}
      </div>

      <div className="min-h-[120px] w-full">
        <AnimatePresence mode="wait">
          {ending && game.busted ? (
            <motion.p
              key="boom"
              className="pt-3 text-center font-display text-2xl text-loss"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [1.2, 1], opacity: 1 }}
            >
              💥 BOOM ! Voltorb…
            </motion.p>
          ) : ending && game.jackpot ? (
            <motion.p
              key="jack"
              className="pt-3 text-center font-display text-2xl text-gold"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [1.25, 1], opacity: 1 }}
            >
              🏆 JACKPOT ! Le coffre est plein !
            </motion.p>
          ) : (
            <motion.div
              key="play"
              className="flex w-full flex-col gap-2.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <button
                type="button"
                onClick={() =>
                  onCashout({ pot: game.pot, busted: false, jackpot: false })
                }
                disabled={!canCash}
                className="anim-glow w-full rounded-2xl px-5 py-4 font-display text-xl tracking-wide text-ink transition active:translate-y-0.5 disabled:opacity-40 disabled:[animation:none]"
                style={{
                  background:
                    "linear-gradient(180deg,#ffe88a,#ffd23f 55%,#f5a623)",
                  border: "3px solid #1a0e10",
                }}
              >
                💰 Encaisser {game.pot}
                {CONFIG.currency}
              </button>
              <p className="text-center font-body text-xs text-cream/60">
                {game.flips === 0
                  ? "Retourne une carte… évite les Voltorbs 👀"
                  : "Encore une carte pour monter, ou encaisse. Gare à la Team Rocket 🚀"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Screen>
  );
}
