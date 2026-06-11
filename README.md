# 🎴 Le Coffre du Dresseur

Un mini-jeu mobile-first pour offrir une carte Pokémon, façon casino
(**Voltorb Flip / Mines**) : le joueur part de **0€**, retourne des cartes pour
faire grimper sa cagnotte… mais **2 Voltorbs cachés** font tout exploser. Il
encaisse quand il veut. Plus il creuse, plus ça monte et plus c'est risqué
(jackpot à 150€). S'il finit sous 50€ (ex. explosion), un **filet d'anniversaire**
lui offre quand même 50€ — révélé seulement à la fin. Le montant final devient le
budget de sa carte.

## Lancer en local

```bash
npm install
npm run dev
```

Ouvre http://localhost:3000 (idéalement en vue mobile, ~390px).

## À personnaliser

Tout est dans **`lib/config.ts`** :

- `brotherName` — le prénom (ou passe-le dans l'URL : `?name=Léo`).
- `contact.href` / `contact.label` — comment te joindre sur l'écran final
  (WhatsApp `https://wa.me/33...`, SMS `sms:+33...`, Instagram…).
- `birthdayFloor` / `maxAmount` — filet d'anniversaire (50€) et jackpot (150€).
- `voltorbs` / `gains` / `malus` — le deck : nb de bombes 💥, valeurs des
  Pokéballs (+€) et des Team Rocket (−€). C'est ici que se règle la difficulté.

## Astuces

- `?reset=1` réinitialise le verrou anti-rejeu (utile pour tester).
- `node scripts/simulate.mjs` simule des milliers de parties et vérifie que le
  montant final reste toujours dans [50, 150] + affiche la distribution.

## Déploiement

Pousse sur GitHub et importe le repo sur **Vercel** (préréglages Next.js, aucune
config). Envoie le lien à ton frère 🎁.
