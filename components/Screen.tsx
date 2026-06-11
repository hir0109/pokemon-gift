"use client";

import { motion } from "framer-motion";

/** Conteneur mobile-first : pleine hauteur, centré, largeur de poche. */
export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[440px] flex-col items-center justify-center gap-6 px-5 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.main>
  );
}
