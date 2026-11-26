/** Impôts sur le logement : 양도소득세, 종합부동산세, 재산세, 취득세. Fonctions pures, valeurs dans params. */
import { P } from './params';
import { progressive, marginal } from './tax';

const C = P.cgt;
export interface CgtIn { buy: number; sell: number; costs?: number; holdY: number; liveY: number; homes: number; adj?: boolean;
  /** Logement acquis en 조정대상지역 : l'exonération exige aussi 2 ans d'habitation (시행령 제154조 ①). */
  needLive?: boolean }
/** 양도소득세 d'un logement. homes : nombre de logements du foyer au jour de la vente ; adj : logement vendu en 조정대상지역 (중과). */
export function cgt(i: CgtIn) {
  const gain = Math.max(0, i.sell - i.buy - (i.costs ?? 0));
  const one = i.homes <= 1;
  const exemptOk = one && i.holdY >= C.exemptHoldYears && (!i.needLive || i.liveY >= C.exemptLiveYears);
  const exempt = exemptOk && i.sell <= C.exemptPrice;
  const share = exemptOk ? Math.max(0, (i.sell - C.exemptPrice) / i.sell) : 1;            // 시행령 제160조
  const taxableGain = exempt ? 0 : gain * share;
  const heavy = !one && !!i.adj ? (i.homes >= 3 ? C.surcharge.three : C.surcharge.two) : 0;
  let ltRate = 0;
  if (!heavy && i.holdY >= C.lt1.from) {
    if (one && i.liveY >= 2) {
      const h = Math.min(Math.floor(i.holdY), C.lt2.maxYears) * C.lt2.perYear;
      const l = i.liveY >= 3 ? Math.min(Math.floor(i.liveY), C.lt2.maxYears) * C.lt2.perYear : C.lt2.liveTwo;
      ltRate = Math.min(h, C.lt2.max) + Math.min(l, C.lt2.max);                           // 표 2
    } else ltRate = Math.min(C.lt1.max, C.lt1.start + (Math.min(Math.floor(i.holdY), C.lt1.maxYears) - C.lt1.from) * C.lt1.perYear); // 표 1
  }
  const lt = taxableGain * ltRate;
  const base = Math.max(0, taxableGain - lt - C.basicDeduction);
  const short = i.holdY < 1 ? C.shortHome.under1 : i.holdY < 2 ? C.shortHome.under2 : 0;
  const taxBasic = progressive(base, C.bareme, heavy);
  const tax = Math.max(taxBasic, base * short);                                           // 둘 이상 해당하면 큰 세액 (제104조)
  const local = tax * C.localRate;
  return { gain, exempt, share, taxableGain, ltRate, lt, base, heavy, short, tax, local, total: tax + local, rate: short && base * short >= taxBasic ? short : marginal(base, C.bareme).rate + heavy };
}

const S = P.js;
const ratioOne = (gongsi: number) => S.ratioOne.find((r) => r.upTo === null || gongsi <= r.upTo)!.rate;
/** 재산세 d'un logement (본세 + 도시지역분 + 지방교육세). 지역자원시설세 hors calcul. */
export function jaesanse(gongsi: number, one: boolean) {
  const ratio = one ? ratioOne(gongsi) : S.ratio;
  const base = gongsi * ratio;
  const special = one && gongsi <= S.oneMaxGongsi;
  const tax = progressive(base, special ? S.baremeOne : S.bareme);
  const city = base * S.city;
  const edu = tax * S.edu;
  const total = tax + city + edu;
  const single = tax <= S.singleBillUpTo;
  return { ratio, base, special, tax, city, edu, total, july: single ? total : total / 2, september: single ? 0 : total / 2, standard: progressive(gongsi * ratio, S.bareme) };
}

const B = P.jb;
const pick = (v: number, t: Array<{ from: number; rate: number }>) => t.reduce((r, x) => (v >= x.from ? x.rate : r), 0);
export interface JbIn { gongsi: number; one: boolean; homes: number; age?: number; holdY?: number }
/** 주택분 종합부동산세. Le 재산세 déduit est approché en traitant le total comme un seul logement (시행령 제4조의3). */
export function jongbuse(i: JbIn) {
  const ded = i.one ? B.dedOne : B.dedOther;
  const base = Math.max(0, i.gongsi - ded) * B.ratio;
  const gross = progressive(base, i.homes >= 3 ? B.bareme3 : B.bareme2);
  const js = jaesanse(i.gongsi, i.one);
  const top = S.bareme[S.bareme.length - 1].rate;
  const offset = js.standard > 0 ? Math.min(gross, js.tax * (base * js.ratio * top) / js.standard) : 0;
  const net = gross - offset;
  const creditRate = i.one ? Math.min(B.creditMax, pick(i.age ?? 0, B.age) + pick(i.holdY ?? 0, B.hold)) : 0;
  const credit = net * creditRate;
  const tax = net - credit;
  const rural = tax * B.rural;
  return { ded, base, gross, offset, net, creditRate, credit, tax, rural, total: tax + rural };
}

const A = P.acq;
export interface AcqIn { price: number; homesAfter: number; adj?: boolean; first?: boolean; over85?: boolean }
/** 주택 유상취득 취득세 + 지방교육세 + 농어촌특별세. */
export function acquisition(i: AcqIn) {
  const n = i.homesAfter;
  const heavy = (n === 2 && i.adj) || (n === 3 && !i.adj) ? A.heavy8 : (n >= 3 && i.adj) || n >= 4 ? A.heavy12 : 0;
  const eok = i.price / 1e8;
  const std = i.price <= A.lowUpTo ? A.low : i.price > A.highFrom ? A.high : Math.round((eok * 2 / 3 - 3) * 100) / 1e4;   // taux arrondi à 4 décimales : 7억 → 1,67 % (제11조 ① 8호 나목)
  const rate = heavy || std;
  const tax = i.price * rate;
  const edu = heavy ? i.price * (A.heavyBase - A.refRate) * A.eduShare : i.price * std * A.eduFactor * A.eduShare;
  const ruralRate = heavy ? (heavy - A.heavyBase + A.refRate) * A.ruralShare : A.refRate * A.ruralShare;
  const rural = i.over85 ? i.price * ruralRate : 0;
  const relief = i.first && !heavy && n === 1 && i.price <= A.first.maxPrice ? Math.min(tax, A.first.relief) : 0;
  return { rate, heavy: !!heavy, tax, relief, edu, rural, total: tax - relief + edu + rural };
}

const K = P.stock;
export interface StockIn { foreign: number; major: number; kospi: number; kosdaq: number; dividends: number }
/** 주식 : 해외주식·대주주 양도세 (기본공제 한 번), 증권거래세, 배당 원천징수. */
export function stock(i: StockIn) {
  let ded = K.deduction;
  const fBase = Math.max(0, i.foreign - ded); ded = Math.max(0, ded - Math.max(0, i.foreign));
  const mBase = Math.max(0, i.major - ded);
  const fTax = fBase * K.foreign;
  const mTax = Math.min(mBase, K.major.upTo) * K.major.rate + Math.max(0, mBase - K.major.upTo) * K.major.above;
  const gainsTax = (fTax + mTax) * (1 + K.localRate);
  const trade = i.kospi * (K.trade.kospi + K.trade.kospiRural) + i.kosdaq * K.trade.kosdaq;
  const div = i.dividends * K.withhold * (1 + K.localRate);
  return { fBase, mBase, fTax, mTax, gainsTax, trade, div, global: i.dividends > K.globalOver, total: gainsTax + trade + div };
}
