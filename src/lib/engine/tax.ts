/** Barèmes progressifs et impôts de succession / donation (상속세 및 증여세법). Fonctions pures, valeurs dans params. */
import { P } from './params';
export interface Tranche { upTo: number | null; rate: number }
/** Impôt progressif par tranches ; `plus` : points ajoutés à chaque taux (중과). */
export function progressive(base: number, bareme: Tranche[], plus = 0): number {
  let tax = 0, prev = 0;
  for (const t of bareme) {
    const top = t.upTo ?? Infinity;
    if (base > prev) tax += (Math.min(base, top) - prev) * (t.rate + plus);
    prev = top;
  }
  return Math.max(0, tax);
}
/** Taux marginal, 누진공제 (ce qu'on retranche de base × taux) et taux effectif. */
export function marginal(base: number, bareme: Tranche[]) {
  const b = Math.max(0, base);
  const t = bareme.find((x) => x.upTo === null || b <= x.upTo)!;
  const tax = progressive(b, bareme);
  return { rate: t.rate, deduct: b * t.rate - tax, tax, effective: b > 0 ? tax / b : 0 };
}
const SJ = P.sj;
export const sjTax = (base: number) => progressive(Math.max(0, base), SJ.bareme);

export interface InheritIn { assets: number; fin: number; debts: number; funeral: number; bongan?: number; giftsHeirs?: number; giftsOthers?: number;
  spouse: boolean; spouseGets: number; children: number; minorYears?: number; seniors?: number; cohab?: number; onTime?: boolean }
/** 상속세 : 과세가액 → 공제 (기초·인적 / 일괄, 배우자, 금융재산, 동거주택, 한도) → 과세표준 → 세액 → 신고세액공제. */
export function inheritance(i: InheritIn) {
  const F = SJ.funeral;
  const funeral = Math.min(Math.max(i.funeral, F.min), F.max) + Math.min(i.bongan ?? 0, F.bonganMax);
  const gifts = (i.giftsHeirs ?? 0) + (i.giftsOthers ?? 0);
  const value = Math.max(0, i.assets - i.debts - funeral) + gifts;                       // 상속세 과세가액 (제13조)
  const personal = i.children * SJ.child + (i.minorYears ?? 0) * SJ.minorPerYear + (i.seniors ?? 0) * SJ.senior;
  const soleSpouse = i.spouse && i.children === 0;                                       // 배우자 단독상속 : 일괄공제 없음 (제21조 ②)
  const lump = soleSpouse ? SJ.basic + personal : Math.max(SJ.basic + personal, SJ.lump);
  let spouse = 0;
  if (i.spouse) {
    const share = i.children > 0 ? (1 + P.civil.spouseBonus) / (1 + P.civil.spouseBonus + i.children) : 1;
    const limit = Math.min(Math.max(0, (i.assets - i.debts + (i.giftsHeirs ?? 0)) * share), SJ.spouseMax);   // 제19조 ① (배우자 사전증여 과세표준은 0으로 봄)
    spouse = Math.max(SJ.spouseMin, Math.min(i.spouseGets, limit));                      // 최소 5억 (제19조 ④)
  }
  const fin = i.fin <= SJ.fin.allUpTo ? Math.max(0, i.fin) : Math.min(Math.max(i.fin * SJ.fin.rate, SJ.fin.min), SJ.fin.max);
  const cohab = Math.min(i.cohab ?? 0, SJ.cohab.max);
  const wanted = lump + spouse + fin + cohab;
  const cap = Math.max(0, value - (value > SJ.capGiftsOver ? gifts : 0));                // 공제 적용 한도 (제24조)
  const deductions = Math.min(wanted, cap);
  const base = Math.max(0, value - deductions);
  const tax = sjTax(base);
  const credit = i.onTime === false ? 0 : tax * SJ.filingCredit;
  return { funeral, value, personal, lump, spouse, fin, cohab, wanted, deductions, base, tax, credit, due: tax - credit, rate: marginal(base, SJ.bareme).rate, effective: value > 0 ? (tax - credit) / value : 0 };
}

export type GiftRel = 'spouse' | 'ascAdult' | 'ascMinor' | 'desc' | 'otherKin' | 'none';
export const giftDeduction = (rel: GiftRel): number => (rel === 'none' ? 0 : SJ.gift[rel]);
export interface GiftIn { rel: GiftRel; amount: number; prior?: number; marriage?: number; skip?: boolean; minorBig?: boolean; onTime?: boolean }
/** 증여세 : (이번 증여 + 10년 내 같은 증여자 증여 − 공제) × 세율 − 앞선 증여분 세액 ; 세대생략 할증 ; 신고세액공제. */
export function gift(i: GiftIn) {
  const ded = giftDeduction(i.rel);
  const canMarry = i.rel === 'ascAdult';
  const marriage = canMarry ? Math.min(i.marriage ?? 0, SJ.gift.marriage) : 0;
  const prior = Math.max(0, i.prior ?? 0);
  const base = Math.max(0, i.amount + prior - ded - marriage);
  const basePrior = Math.max(0, prior - ded);
  const taxAll = sjTax(base);
  const taxPrior = Math.min(taxAll, sjTax(basePrior));                                  // 납부세액공제 (앞선 증여가 같은 규칙으로 과세됐다고 봄)
  let tax = taxAll - taxPrior;
  const skipRate = i.skip ? (i.minorBig && i.amount > SJ.skip.bigOver ? SJ.skip.rateMinorBig : SJ.skip.rate) : 0;
  const surcharge = tax * skipRate;
  tax += surcharge;
  const credit = i.onTime === false ? 0 : tax * SJ.filingCredit;
  return { ded, marriage, base, taxAll, taxPrior, surcharge, tax, credit, due: tax - credit, rate: marginal(base, SJ.bareme).rate };
}
/** Donner `total` en une fois, ou en n dons égaux espacés de plus de 10 ans (chaque don retrouve sa 공제). */
export function giftSplit(total: number, n: number, rel: GiftRel) {
  const k = Math.max(1, Math.round(n));
  const one = gift({ rel, amount: total });
  const each = gift({ rel, amount: total / k });
  return { one, each, k, totalSplit: each.due * k, saving: one.due - each.due * k, years: (k - 1) * SJ.gift.aggregateYears };
}
