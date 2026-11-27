/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatWon, formatMan, formatPercent, formatNumber, displayDate } from '../format';
import { P } from '../engine/params';
import { mkDate } from '../engine/dates';
import { BUILD_TODAY } from '../today';
export type L = 'ko' | 'en';
export const T = <A>(l: L, ko: A, en: A) => (l === 'en' ? en : ko);
export const won = (x: number, l: L) => formatWon(x, l);
export const man = (x: number, l: L) => formatMan(Math.round(x / 1e4) * 1e4, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const date = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'ko-KR');
export const yesNo = (l: L) => [{ value: '0', label: T(l, '아니요', 'No') }, { value: '1', label: T(l, '예', 'Yes') }];
export const U = (l: L) => T(l, '원', 'KRW');
/** Personnage d'exemple unique du site (params.exemple). */
export const X = P.exemple.valeurs;
export const opts = (l: L, list: Array<[string, string]>) => list.map(([ko, en], i) => ({ value: String(i + 1), label: T(l, ko, en) }));
const ANNEE = Number(BUILD_TODAY.slice(0, 4));
const suite = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_, i) => de + i);
/** Date en trois listes (année, mois, jour), ids `<p>a`, `<p>m`, `<p>j` ; par défaut la date du personnage d'exemple.
 *  2026-11-27 (testeurs du 26/11 : date limite tirée d'une date d'exemple déjà passée) : champ `decisif` (jamais replié)
 *  et `dateExemple` : après hydratation, la date devient « aujourd'hui moins l'écart du build » (même écart qu'au build).
 *  `jours` : écart voulu à la place de la date du personnage (0 = aujourd'hui).
 *  shortcut: la liste des années s'arrête à l'année du build ; rebâtir le site chaque année (déjà requis par les barèmes). */
export const champsDate = (l: L, p: string, label: string, help?: string, def: [number, number, number] = [X.y, X.m, X.d], jours?: number) => {
  const j0 = Date.UTC(+BUILD_TODAY.slice(0, 4), +BUILD_TODAY.slice(5, 7) - 1, +BUILD_TODAY.slice(8, 10));
  const joursAvant = jours ?? Math.round((j0 - Date.UTC(def[0], def[1] - 1, def[2])) / 864e5);
  const d = new Date(j0 - joursAvant * 864e5);
  const v: [number, number, number] = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
  const ex = (partie: 'a' | 'm' | 'j') => ({ decisif: true, dateExemple: { joursAvant, partie } });
  return [
    { id: `${p}a`, label, def: v[0], help, options: suite(ANNEE - 12, ANNEE).reverse().map((y) => ({ value: String(y), label: T(l, `${y}년`, String(y)) })), ...ex('a') },
    { id: `${p}m`, label: T(l, '월', 'Month'), def: v[1], options: suite(1, 12).map((x) => ({ value: String(x), label: T(l, `${x}월`, String(x)) })), ...ex('m') },
    { id: `${p}j`, label: T(l, '일', 'Day'), def: v[2], options: suite(1, 31).map((x) => ({ value: String(x), label: T(l, `${x}일`, String(x)) })), ...ex('j') },
  ];
};
export const dateDe = (v: Record<string, number>, p: string) => mkDate(v[`${p}a`], v[`${p}m`], v[`${p}j`]);
export const BIG = 1e12;
