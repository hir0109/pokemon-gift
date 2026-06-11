/**
 * Verrou anti-rejeu : une fois la partie encaissée, le montant est figé
 * dans le navigateur. Pas de relance pour viser 150€.
 */

const KEY = "coffre-du-dresseur:result";

export interface SavedResult {
  amount: number;
  date: string;
}

export function getResult(): SavedResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedResult;
    if (typeof parsed.amount !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveResult(amount: number): SavedResult {
  const result: SavedResult = { amount, date: new Date().toISOString() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(result));
  } catch {
    /* stockage indisponible (navigation privée) — on ignore */
  }
  return result;
}

export function clearResult(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
}
