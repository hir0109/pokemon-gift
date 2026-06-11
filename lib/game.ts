import { CONFIG } from "./config";

/**
 * Moteur « Voltorb Flip » (Mines, façon casino) avec péripéties.
 *
 * Un deck est mélangé sur le plateau. Chaque carte cache :
 *   - 🔵 Pokéball     → +€ : la cagnotte monte.
 *   - 🚀 Team Rocket  → −€ : on te vole une partie de la cagnotte (elle BAISSE).
 *   - 💥 Voltorb      → explosion : tu perds TOUT (pot = 0), partie finie.
 * On encaisse quand on veut. Atteindre `maxAmount` = jackpot.
 *
 * Le filet d'anniversaire (`birthdayFloor`) n'est pas un mécanisme de jeu : il
 * est appliqué seulement à l'encaissement (cf. `finalAmount`).
 */

export type TileState = "hidden" | "pokeball" | "rocket" | "voltorb";

type Kind = "pokeball" | "rocket" | "voltorb";
interface Content {
  kind: Kind;
  /** € signés à appliquer (0 pour un Voltorb). */
  value: number;
}

export interface MinesState {
  tiles: TileState[];
  contents: Content[];
  /** € révélés (signés) par carte, pour l'affichage. */
  values: number[];
  pot: number;
  flips: number;
  busted: boolean;
  done: boolean;
  jackpot: boolean;
}

function buildDeck(): Content[] {
  const deck: Content[] = [];
  for (let i = 0; i < CONFIG.voltorbs; i++)
    deck.push({ kind: "voltorb", value: 0 });
  for (const g of CONFIG.gains) deck.push({ kind: "pokeball", value: g });
  for (const m of CONFIG.malus) deck.push({ kind: "rocket", value: -m });

  // Fisher–Yates
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const clampPot = (n: number) => Math.max(0, Math.min(CONFIG.maxAmount, n));

export function totalCards(): number {
  return CONFIG.voltorbs + CONFIG.gains.length + CONFIG.malus.length;
}

export function createGame(): MinesState {
  const contents = buildDeck();
  const n = contents.length;
  return {
    tiles: new Array<TileState>(n).fill("hidden"),
    contents,
    values: new Array<number>(n).fill(0),
    pot: 0,
    flips: 0,
    busted: false,
    done: false,
    jackpot: false,
  };
}

/** Retourne la carte `i` et renvoie un nouvel état (immuable). */
export function flip(state: MinesState, i: number): MinesState {
  if (state.done || state.tiles[i] !== "hidden") return state;
  const content = state.contents[i];
  const tiles = state.tiles.slice();

  if (content.kind === "voltorb") {
    tiles[i] = "voltorb";
    return { ...state, tiles, pot: 0, busted: true, done: true };
  }

  tiles[i] = content.kind;
  const values = state.values.slice();
  values[i] = content.value;
  const pot = clampPot(state.pot + content.value);
  const jackpot = pot >= CONFIG.maxAmount;

  return {
    ...state,
    tiles,
    values,
    pot,
    flips: state.flips + 1,
    jackpot,
    done: jackpot,
  };
}

/** Révèle tous les Voltorbs (drama de fin de partie). */
export function revealBombs(state: MinesState): TileState[] {
  return state.tiles.map((t, i) =>
    state.contents[i].kind === "voltorb" ? "voltorb" : t
  );
}

export function hiddenCount(state: MinesState): number {
  return state.tiles.filter((t) => t === "hidden").length;
}

/** Proba que la prochaine carte ne soit PAS un Voltorb. */
export function nextSafeChance(state: MinesState): number {
  const hidden = hiddenCount(state);
  if (hidden <= 0) return 1;
  const bombsLeft = state.tiles.reduce(
    (acc, t, i) =>
      t === "hidden" && state.contents[i].kind === "voltorb" ? acc + 1 : acc,
    0
  );
  return (hidden - bombsLeft) / hidden;
}

/** Montant réellement offert : filet d'anniversaire appliqué ici. */
export function finalAmount(pot: number): number {
  return Math.max(CONFIG.birthdayFloor, pot);
}
