"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CONFIG } from "@/lib/config";
import { finalAmount } from "@/lib/game";
import { getResult, saveResult, clearResult } from "@/lib/storage";
import { useSound } from "@/hooks/useSound";
import { BirthdayScreen } from "@/components/screens/BirthdayScreen";
import { RulesScreen } from "@/components/screens/RulesScreen";
import { GameScreen, type CashoutResult } from "@/components/screens/GameScreen";
import { SecondChanceScreen } from "@/components/screens/SecondChanceScreen";
import { CashoutScreen } from "@/components/screens/CashoutScreen";
import { InstructionsScreen } from "@/components/screens/InstructionsScreen";
import { AlreadyPlayedScreen } from "@/components/screens/AlreadyPlayedScreen";

type ScreenName =
  | "loading"
  | "birthday"
  | "rules"
  | "game"
  | "secondchance"
  | "cashout"
  | "instructions"
  | "locked";

export default function Home() {
  const [screen, setScreen] = useState<ScreenName>("loading");
  const [name, setName] = useState<string>(CONFIG.brotherName);
  const [amount, setAmount] = useState<number>(CONFIG.birthdayFloor);
  const [busted, setBusted] = useState(false);
  const [jackpot, setJackpot] = useState(false);
  // Seconde chance : une nouvelle partie est lancée en remontant GameScreen
  // (clé qui change) ; on ne « verrouille » qu'à l'encaissement final.
  const [secondChanceUsed, setSecondChanceUsed] = useState(false);
  const [gameKey, setGameKey] = useState(0);
  const { play, muted, toggleMute } = useSound();

  // Lecture client : ?name=, ?reset= et verrou de partie.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qName = params.get("name");
    if (qName) setName(qName.trim().slice(0, 24));

    if (params.get("reset") === "1") clearResult();

    const saved = getResult();
    if (saved) {
      setAmount(saved.amount);
      setScreen("locked");
    } else {
      setScreen("birthday");
    }
  }, []);

  function finalize(result: CashoutResult) {
    const final = finalAmount(result.pot); // filet d'anniversaire appliqué ici
    saveResult(final);
    setAmount(final);
    setBusted(result.busted);
    setJackpot(result.jackpot);
    if (!result.busted) play("cash");
    setScreen("cashout");
  }

  function handleGameResult(result: CashoutResult) {
    // 1ʳᵉ explosion → on propose une seconde chance avant d'appliquer le filet.
    if (result.busted && !secondChanceUsed) {
      setScreen("secondchance");
      return;
    }
    finalize(result);
  }

  function startSecondChance() {
    setSecondChanceUsed(true);
    setGameKey((k) => k + 1); // remonte GameScreen = nouvelle partie
    setScreen("game");
  }

  return (
    <>
      {/* bouton son */}
      {screen !== "loading" && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Activer le son" : "Couper le son"}
          className="fixed right-3 top-3 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-lg ring-1 ring-white/15 backdrop-blur active:scale-95"
        >
          {muted ? "🔇" : "🔊"}
        </button>
      )}

      <AnimatePresence mode="wait">
        {screen === "birthday" && (
          <BirthdayScreen
            key="birthday"
            name={name}
            onStart={() => setScreen("rules")}
          />
        )}
        {screen === "rules" && (
          <RulesScreen key="rules" onPlay={() => setScreen("game")} />
        )}
        {screen === "game" && (
          <GameScreen
            key={`game-${gameKey}`}
            play={play}
            lastChance={secondChanceUsed}
            onCashout={handleGameResult}
          />
        )}
        {screen === "secondchance" && (
          <SecondChanceScreen key="secondchance" onRetry={startSecondChance} />
        )}
        {screen === "cashout" && (
          <CashoutScreen
            key="cashout"
            amount={amount}
            busted={busted}
            jackpot={jackpot}
            onNext={() => setScreen("instructions")}
          />
        )}
        {screen === "instructions" && (
          <InstructionsScreen key="instructions" amount={amount} />
        )}
        {screen === "locked" && (
          <AlreadyPlayedScreen
            key="locked"
            amount={amount}
            onSeeInstructions={() => setScreen("instructions")}
          />
        )}
      </AnimatePresence>
    </>
  );
}
