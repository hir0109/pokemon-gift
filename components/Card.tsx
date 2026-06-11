"use client";

import { motion } from "framer-motion";
import type { TileState } from "@/lib/game";
import { Pokeball } from "./Pokeball";

export function Card({
  tile,
  value,
  onClick,
  disabled,
  index = 0,
}: {
  tile: TileState;
  value?: number;
  onClick?: () => void;
  disabled?: boolean;
  index?: number;
}) {
  const revealed = tile !== "hidden";
  const isVoltorb = tile === "voltorb";
  const isRocket = tile === "rocket";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled || revealed}
      aria-label={
        isVoltorb ? "Voltorb !" : revealed ? "Pokéball" : "Carte face cachée"
      }
      className="card-3d relative aspect-square w-full focus:outline-none disabled:cursor-default"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03, type: "spring", stiffness: 260, damping: 20 }}
      whileTap={!disabled && !revealed ? { scale: 0.92 } : undefined}
    >
      <motion.div
        className="preserve-3d relative h-full w-full"
        animate={{ rotateY: revealed ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ---- Dos (face cachée) ---- */}
        <div
          className="backface-hidden absolute inset-0 flex items-center justify-center overflow-hidden rounded-xl"
          style={{
            background: "linear-gradient(150deg,#ee1515,#9c0a0a)",
            border: "3px solid #1a0e10",
            boxShadow:
              "inset 0 2px 6px rgba(255,255,255,0.22), inset 0 -8px 14px rgba(0,0,0,0.45), 0 8px 18px -8px rgba(0,0,0,0.7)",
          }}
        >
          <span
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg,transparent 38%,rgba(255,255,255,0.22) 50%,transparent 62%)",
            }}
          />
          <span className="font-display text-2xl text-cream/85">?</span>
        </div>

        {/* ---- Face révélée ---- */}
        {isVoltorb ? (
          <motion.div
            className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-xl"
            style={{
              transform: "rotateY(180deg)",
              background: "radial-gradient(circle at 50% 40%,#ff7a2a,#7a1010 70%)",
              border: "3px solid #ffb02e",
              boxShadow: "0 0 26px 2px rgba(255,90,40,0.8)",
            }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 0.4 }}
          >
            <span className="text-4xl drop-shadow">💥</span>
            <span className="font-display text-[11px] tracking-wider text-cream">
              VOLTORB
            </span>
          </motion.div>
        ) : isRocket ? (
          <div
            className="backface-hidden absolute inset-0 flex flex-col items-center justify-center gap-0.5 rounded-xl"
            style={{
              transform: "rotateY(180deg)",
              background: "linear-gradient(160deg,#7a2da0,#3a0f54)",
              border: "3px solid #c77dff",
              boxShadow: "0 0 18px -2px #c77dff, inset 0 2px 8px rgba(255,255,255,0.12)",
            }}
          >
            <span className="text-2xl leading-none">🚀</span>
            <span className="font-display text-xs leading-none text-[#f3c6ff]">
              {value ?? 0}
            </span>
          </div>
        ) : (
          <div
            className="backface-hidden absolute inset-0 flex flex-col items-center justify-center gap-0.5 rounded-xl"
            style={{
              transform: "rotateY(180deg)",
              background: "linear-gradient(160deg,#1f7a4d,#0c4a2d)",
              border: "3px solid #46e08a",
              boxShadow:
                "0 0 18px -2px #46e08a, inset 0 2px 8px rgba(255,255,255,0.12)",
            }}
          >
            <Pokeball size={34} />
            {value != null && value > 0 && (
              <span className="font-display text-xs leading-none text-gain">
                +{value}
              </span>
            )}
          </div>
        )}
      </motion.div>
    </motion.button>
  );
}
