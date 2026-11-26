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
/** Date en trois listes (année, mois, jour), ids `<p>a`, `<p>m`, `<p>j` ; par défaut la date du personnage d'exemple. */
export const champsDate = (l: L, p: string, label: string, help?: string, def: [number, number, number] = [X.y, X.m, X.d]) => [
  { id: `${p}a`, label, def: def[0], help, options: suite(ANNEE - 12, ANNEE).reverse().map((y) => ({ value: String(y), label: T(l, `${y}년`, String(y)) })) },
  { id: `${p}m`, label: T(l, '월', 'Month'), def: def[1], options: suite(1, 12).map((x) => ({ value: String(x), label: T(l, `${x}월`, String(x)) })) },
  { id: `${p}j`, label: T(l, '일', 'Day'), def: def[2], options: suite(1, 31).map((x) => ({ value: String(x), label: T(l, `${x}일`, String(x)) })) },
];
export const dateDe = (v: Record<string, number>, p: string) => mkDate(v[`${p}a`], v[`${p}m`], v[`${p}j`]);
export const BIG = 1e12;
