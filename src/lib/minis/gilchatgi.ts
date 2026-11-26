import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
import { T, man, opts, type L } from './_kit';

/** Accueil : l'événement → la page et l'échéance qui compte. Chemins en dur (pas de routeur côté client). */
const WAY: Array<{ ko: [string, string]; en: [string, string]; go: [string, string]; rows: (l: L) => Array<[string, string]> }> = [
  { ko: ['먼저 볼 것', '빚이 많으면 상속포기, 아니면 상속세'], en: ['Start with', 'Renunciation if debts are high, otherwise inheritance tax'], go: ['sangsokse', 'inheritance-tax'],
    rows: (l) => [[T(l, '상속포기·한정승인', 'Renounce or limit the inheritance'), T(l, `사망을 안 날부터 ${P.civil.optMonths}개월`, `${P.civil.optMonths} months from learning of the death`)], [T(l, '상속세 신고', 'Inheritance tax return'), T(l, `사망한 달의 말일부터 ${P.sj.inheritMonths}개월`, `${P.sj.inheritMonths} months from the end of the month of death`)], [T(l, '유류분 청구', 'Forced-share claim'), T(l, `안 날부터 ${P.civil.forcedKnowYears}년`, `${P.civil.forcedKnowYears} year from knowing`)]] },
  { ko: ['먼저 볼 것', '증여세 계산기'], en: ['Start with', 'Gift tax calculator'], go: ['jeungyeose', 'gift-tax'],
    rows: (l) => [[T(l, '증여세 신고', 'Gift tax return'), T(l, `받은 달의 말일부터 ${P.sj.giftMonths}개월`, `${P.sj.giftMonths} months from the end of the month of the gift`)], [T(l, '성인 자녀가 부모에게서 세금 없이 받는 금액', 'Tax-free from parents to an adult child'), T(l, `10년 동안 ${man(P.sj.gift.ascAdult, l)}`, `${man(P.sj.gift.ascAdult, l)} per 10 years`)]] },
  { ko: ['먼저 볼 것', '살 때는 취득세, 팔 때는 양도소득세'], en: ['Start with', 'Acquisition tax to buy, capital gains tax to sell'], go: ['chwideukse', 'acquisition-tax'],
    rows: (l) => [[T(l, '취득세 신고', 'Acquisition tax'), T(l, '잔금일부터 60일', '60 days from the balance payment')], [T(l, '양도소득세 신고', 'Capital gains tax'), T(l, '판 달의 말일부터 2개월', '2 months from the end of the month of sale')], [T(l, '1세대 1주택 비과세 기준', 'Single-home exemption up to'), man(P.cgt.exemptPrice, l)]] },
  { ko: ['먼저 볼 것', '재산세, 공시가격이 높으면 종합부동산세'], en: ['Start with', 'Property tax, and holding tax for high official prices'], go: ['jaesanse', 'property-tax'],
    rows: (l) => [[T(l, '재산세', 'Property tax'), T(l, '7월 16~31일, 9월 16~30일', '16–31 July and 16–30 September')], [T(l, '종합부동산세', 'Holding tax'), T(l, '12월 1~15일', '1–15 December')], [T(l, '종부세가 시작되는 공시가격 (1세대 1주택)', 'Holding tax starts above (single home)'), man(P.jb.dedOne, l)]] },
  { ko: ['먼저 볼 것', '협의이혼 절차와 날짜'], en: ['Start with', 'Uncontested divorce steps and dates'], go: ['hyeobui-ihon', 'uncontested-divorce'],
    rows: (l) => [[T(l, '숙려기간', 'Waiting period'), T(l, `자녀가 있으면 ${P.civil.waitChild}개월, 없으면 ${P.civil.waitNoChild}개월`, `${P.civil.waitChild} months with a child, ${P.civil.waitNoChild} without`)], [T(l, '재산분할 청구', 'Property division claim'), T(l, `이혼 후 ${P.civil.divisionYears}년`, `${P.civil.divisionYears} years after the divorce`)], [T(l, '위자료 청구', 'Damages claim'), T(l, `${P.civil.tortKnowYears}년`, `${P.civil.tortKnowYears} years`)]] },
];
export default (l: L): MiniSpec => ({
  title: T(l, '무슨 일이 있으신가요? 세금과 기한 찾기', 'What happened? Find the tax and the deadline'),
  cta: '',
  inputs: [
    { id: 'ev', label: T(l, '해당하는 일을 고르세요', 'Choose what applies'), def: 0, choisir: T(l, '해당하는 일을 고르세요', 'Choose what applies'),
      options: opts(l, [['가족이 돌아가셨다', 'A relative has died'], ['재산을 주거나 받는다', 'Giving or receiving assets'], ['집을 사거나 판다', 'Buying or selling a home'], ['집을 가지고 있다', 'Owning a home'], ['이혼을 생각한다', 'Considering divorce']]) },
  ],
  run: (v) => {
    const w = WAY[v.ev - 1];
    if (!w) return { head: ['', ''], rows: [], vide: true };
    const [k, val] = T(l, w.ko, w.en);
    return { head: [k, val], rows: w.rows(l), verdict: false, go: [T(l, '계산하러 가기', 'Open the calculator'), `/${l}/${T(l, w.go[0], w.go[1])}/`] };
  },
});
