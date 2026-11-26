/** Succession (ordre, renonciation, 유류분) et divorce (partage, 양육비, délais) : 민법. Fonctions pures. */
import { P } from './params';
import { addDays, addMonths, addYears, rollWeekend } from './dates';

const V = P.civil;
/** Dernier jour pour opter (포기·한정승인) : 3 mois après le jour où l'on a su, reporté au lundi si week-end. */
export const optionDeadline = (known: string) => rollWeekend(addMonths(known, V.optMonths));
/** Après l'acceptation limitée : 공고 dans les 5 jours, déclaration des créances pendant 2 mois au moins. */
export function limitedSteps(accepted: string) {
  const notice = addDays(accepted, V.noticeDays);
  return { notice, claimsEnd: addMonths(notice, V.claimMonths) };
}
export const courtFee = (applicants: number) => Math.max(1, Math.round(applicants)) * V.feePerApplicant;

export interface Family { spouse: boolean; children: number; grandchildren: number; parents: number; siblings: number }
export type Rank = 'children' | 'spouseOnly' | 'grandchildren' | 'parents' | 'siblings' | 'cousins';
/** Qui hérite après la renonciation. who : 0 = un enfant seul, 1 = tous les enfants, 2 = le conjoint et tous les enfants.
 *  Tous les enfants renoncent et le conjoint reste : le conjoint hérite seul (대법원 2023. 3. 23.자 2020그42 전원합의체 결정). */
export function afterRenounce(f: Family, who: 0 | 1 | 2): { rank: Rank; withSpouse: boolean } {
  if (who === 0 && f.children > 1) return { rank: 'children', withSpouse: f.spouse };
  if (who <= 1 && f.spouse) return { rank: 'spouseOnly', withSpouse: true };
  if (f.grandchildren > 0) return { rank: 'grandchildren', withSpouse: false };
  if (f.parents > 0) return { rank: 'parents', withSpouse: false };
  if (f.siblings > 0) return { rank: 'siblings', withSpouse: false };
  return { rank: 'cousins', withSpouse: false };
}
/** Part légale (제1009조) : conjoint 1,5 part, chaque enfant (à défaut chaque ascendant) 1 part. */
export function legalShare(me: 'spouse' | 'child' | 'parent', spouse: boolean, children: number, parents: number): number {
  const others = children > 0 ? children : parents;
  const total = (spouse ? 1 + V.spouseBonus : 0) + others;
  if (total <= 0) return 0;
  if (me === 'spouse') return spouse ? (1 + V.spouseBonus) / total : 0;
  if (me === 'child') return children > 0 ? 1 / total : 0;
  return children > 0 || parents <= 0 ? 0 : 1 / total;
}
export interface ForcedIn { estate: number; gifts: number; debts: number; me: 'spouse' | 'child' | 'parent'; spouse: boolean; children: number; parents: number; received: number }
/** 유류분 : (재산 + 산입되는 증여 − 채무) × 법정상속분 × 1/2 (존속 1/3), moins ce que j'ai déjà reçu. */
export function forcedShare(i: ForcedIn) {
  const base = Math.max(0, i.estate + i.gifts - i.debts);
  const share = legalShare(i.me, i.spouse, i.children, i.parents);
  const frac = i.me === 'parent' ? V.forced.asc : i.me === 'spouse' ? V.forced.spouse : V.forced.desc;
  const forced = base * share * frac;
  return { base, share, frac, forced, shortfall: Math.max(0, forced - i.received) };
}
export const forcedDeadlines = (known: string, death: string) => ({ known: addYears(known, V.forcedKnowYears), max: addYears(death, V.forcedMaxYears) });
/** 재산분할 : (biens − dettes) × part choisie ; pas de taux légal. */
export const division = (assets: number, debts: number, pct: number) => Math.max(0, assets - debts) * Math.min(100, Math.max(0, pct)) / 100;
export const divisionDeadline = (divorce: string) => addYears(divorce, V.divisionYears);
export const tortDeadlines = (known: string, act: string) => { const a = addYears(known, V.tortKnowYears), b = addYears(act, V.tortMaxYears); return { known: a, max: b, last: a < b ? a : b }; };
/** 협의이혼 : 확인 au plus tôt après 3 mois (enfant à élever) ou 1 mois ; 신고 dans les 3 mois de la 확인서. */
export function agreedDivorce(guidance: string, child: boolean) {
  const confirm = addDays(addMonths(guidance, child ? V.waitChild : V.waitNoChild), 1);
  return { confirm, reportBy: addMonths(confirm, V.reportMonths) };
}
const Y = P.yangyuk;
/** 양육비 : 평균양육비 du barème (par enfant) × part du revenu du parent qui n'élève pas l'enfant. */
export function childSupport(custodial: number, other: number, age: number, n = 1) {
  const total = Math.max(0, custodial) + Math.max(0, other);
  const row = Y.rows.find((r) => r.upTo === null || total < r.upTo)!;
  const col = Math.max(0, Y.ageBands.findIndex((a) => age < a));
  const avg = row.avg[age >= Y.ageBands[Y.ageBands.length - 1] ? Y.ageBands.length - 1 : col];
  const share = total > 0 ? Math.max(0, other) / total : 0;
  const k = Math.max(1, Math.round(n));
  return { total, avg, share, perChild: avg * share, monthly: avg * share * k, standard: avg * k };
}
