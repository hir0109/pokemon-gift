/**
 * Réglages du cadeau — modifie ce fichier en premier.
 * Le prénom peut aussi être passé dans l'URL : ...?name=Léo
 */
export const CONFIG = {
  /** Prénom du frère (fallback si pas de ?name= dans l'URL). */
  brotherName: "Victor",

  /** On démarre à 0 : le risque commence dès la première carte. */
  startAmount: 0,

  /** Plafond / jackpot : le pot ne dépasse jamais 150€. */
  maxAmount: 150,

  /** Filet de sécurité d'anniversaire : révélé À LA FIN seulement. Si la partie
   *  finit sous ce montant (ex. explosion à 0€), on offre quand même ça. */
  birthdayFloor: 80,

  /** Plateau « Voltorb Flip ». Le deck = `voltorbs` 💥 + `gains` Pokéballs (+€)
   *  + `malus` Team Rocket (−€, des péripéties qui font BAISSER la cagnotte).
   *  Équilibré via scripts/simulate.mjs (jackpot ~14%, vraies descentes). */
  voltorbs: 2,
  gains: [40, 35, 35, 30, 30, 25, 25, 20, 30, 20] as number[],
  malus: [25, 20, 20, 15] as number[], // montants volés par la Team Rocket

  currency: "€",

  /** Écran final : comment envoyer le lien de la carte à Quentin. */
  contact: {
    label: "Envoyer le lien à Quentin",
    // SMS pré-rempli vers Quentin (Victor l'a déjà dans ses contacts).
    href: "sms:+33781554734?&body=Salut%20Quentin%20!%20Voici%20la%20carte%20Pok%C3%A9mon%20que%20je%20veux%20%F0%9F%8E%B4%20:%20",
  },
} as const;

export type Config = typeof CONFIG;
