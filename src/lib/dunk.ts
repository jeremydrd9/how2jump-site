/* Calculs partagés par l'outil « Can I dunk? » et les pages générées par taille.
   Tout est en pouces en interne.

   Allonge debout estimée : régressions calculées le 9 déc 2026 sur les données publiques ANSUR II
   (US Army, 4 082 hommes et 1 986 femmes, https://www.openlab.psu.edu/ansur2/).
   ANSUR II ne mesure pas l'allonge debout. On l'estime par :
   taille + (overheadfingertipreachsitting - sittingheight), soit la taille plus la distance
   que les doigts atteignent au-dessus de la tête, bras levé, en position assise.
   `sd` est l'écart type des résidus, en mm. */
export type Sex = 'male' | 'female';

const MM = 25.4;
export const COEF: Record<Sex, { a: number; h: number; sd: number; a2: number; h2: number; s2: number; sd2: number; n: number }> = {
  male: { a: -153.3, h: 1.3768, sd: 44.5, a2: -171.5, h2: 0.7516, s2: 0.6153, sd2: 33.3, n: 4082 },
  female: { a: -189.1, h: 1.3943, sd: 40.4, a2: -154.0, h2: 0.8103, s2: 0.5517, sd2: 30.7, n: 1986 },
};

/** Hauteur du bord supérieur du cercle, règlement NBA (Rule No. 1, Section II) : 10 pieds. */
export const RIM_IN = 120;
/** Marge des doigts au-dessus du cercle retenue pour un dunk. Hypothèse de travail, pas une mesure. */
export const CLEAR_IN = 6;

export function reachIn(heightIn: number, sex: Sex = 'male', spanIn?: number): number {
  const c = COEF[sex];
  const mm = spanIn ? c.a2 + c.h2 * heightIn * MM + c.s2 * spanIn * MM : c.a + c.h * heightIn * MM;
  return mm / MM;
}
/** Erreur type de l'estimation, en pouces. */
export function reachErrIn(sex: Sex = 'male', withSpan = false): number {
  return (withSpan ? COEF[sex].sd2 : COEF[sex].sd) / MM;
}
export function needIn(reach: number, rim = RIM_IN, clear = 0): number {
  return Math.max(0, rim + clear - reach);
}

export const r1 = (x: number) => Math.round(x * 10) / 10;
export const cm = (inches: number) => Math.round(inches * 2.54);
/** 70 -> 5'10" ; 90.3 -> 7'6.5" (arrondi au demi-pouce). */
export function ftIn(inches: number, half = false): string {
  const v = half ? Math.round(inches * 2) / 2 : Math.round(inches);
  const ft = Math.floor(v / 12);
  const rest = v - ft * 12;
  return `${ft}'${rest}"`;
}

/* Pages générées : premier lot de 10 tailles (5'5 à 6'2). */
export const PUBLISHED = '2026-12-09';
export const HEIGHTS = [65, 66, 67, 68, 69, 70, 71, 72, 73, 74];
export const heightSlug = (h: number) => `${Math.floor(h / 12)}-${h % 12}`;
export const heightLabel = (h: number) => `${Math.floor(h / 12)}'${h % 12}`;
export const heightUrl = (h: number) => `/dunk/${heightSlug(h)}/`;
