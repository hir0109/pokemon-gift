/**
 * Sanity-check du moteur « Voltorb Flip » — miroir de lib/game.ts + lib/config.ts.
 * Vérifie que le montant final reste dans [FLOOR, CAP] et affiche la
 * distribution + le taux d'explosion et de péripéties (Team Rocket).
 *
 *   node scripts/simulate.mjs
 *
 * (Garder le deck aligné si tu modifies lib/config.ts.)
 */
const CAP = 150;
const FLOOR = 50; // birthdayFloor (appliqué à la fin)
const VOLTORBS = 2;
const GAINS = [40, 35, 35, 30, 30, 25, 25, 20, 30, 20];
const MALUS = [25, 20, 20, 15];

function buildDeck() {
  const d = [];
  for (let i = 0; i < VOLTORBS; i++) d.push({ kind: "voltorb", value: 0 });
  for (const g of GAINS) d.push({ kind: "pokeball", value: g });
  for (const m of MALUS) d.push({ kind: "rocket", value: -m });
  for (let i = d.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

const clampPot = (n) => Math.max(0, Math.min(CAP, n));

// strat: number = encaisse dès pot>=seuil.
function play(strat) {
  const deck = buildDeck();
  let pot = 0;
  let flips = 0;
  let rockets = 0;
  for (const c of deck) {
    if (c.kind === "voltorb") return { final: 0, busted: true, flips, rockets };
    if (c.kind === "rocket") rockets++;
    pot = clampPot(pot + c.value);
    flips++;
    if (pot >= CAP) return { final: CAP, busted: false, flips, rockets };
    if (pot >= strat) return { final: pot, busted: false, flips, rockets };
  }
  return { final: pot, busted: false, flips, rockets };
}

const strategies = {
  "encaisse vite (≥80€)": 80,
  "vise gros (≥110€)": 110,
  "tout ou rien (push max)": CAP + 1,
};

const N = 400000;
let gMin = Infinity;
let gMax = -Infinity;

for (const [label, strat] of Object.entries(strategies)) {
  const b = { "50": 0, "55-95": 0, "100-145": 0, "150": 0 };
  let sum = 0;
  let bust = 0;
  let rockets = 0;
  for (let i = 0; i < N; i++) {
    const r = play(strat);
    const net = Math.max(FLOOR, r.final);
    gMin = Math.min(gMin, net);
    gMax = Math.max(gMax, net);
    if (net < FLOOR || net > CAP) throw new Error(`HORS BORNES: ${net}`);
    sum += net;
    if (r.busted) bust++;
    rockets += r.rockets;
    if (net <= 50) b["50"]++;
    else if (net < 100) b["55-95"]++;
    else if (net < 150) b["100-145"]++;
    else b["150"]++;
  }
  const pct = (k) => ((b[k] / N) * 100).toFixed(0).padStart(3);
  console.log(
    `\n${label}\n  net moyen ${(sum / N).toFixed(0)}€  ·  explose ${((bust / N) * 100).toFixed(0)}%  ·  Team Rocket ${(rockets / N).toFixed(2)}/partie\n  ` +
      `50€:${pct("50")}%  55-95€:${pct("55-95")}%  100-145€:${pct("100-145")}%  150€:${pct("150")}%`
  );
}

console.log(
  `\n✅ ${N * Object.keys(strategies).length} parties — net réel [${gMin}, ${gMax}] ⊆ [${FLOOR}, ${CAP}]`
);
