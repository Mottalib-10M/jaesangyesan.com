import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, num, U, X, opts, BIG, type L } from './_kit';
import { RELS, relOptions } from './jeungyeose';

/** 증여세율 : 한 번에 줄 때와 10년 간격으로 나눠 줄 때의 세금과 최고 구간 세율. */
export default (l: L): MiniSpec => ({
  title: T(l, '증여세율 비교: 한 번에 vs 10년마다 나눠서', 'Gift tax rate: one gift or split every 10 years'),
  cta: '',
  exemple: (v) => T(l, `예: 부모가 성인 자녀에게 모두 ${man(v.total, l)}을 주려는 경우`, `Example for a parent who plans to give an adult child ${man(v.total, l)} in all`),
  inputs: [
    { id: 'total', label: T(l, '주려는 금액 전체', 'Total to give'), def: X.splitTotal, unit: U(l), max: BIG },
    { id: 'n', label: T(l, '몇 번에 나눠 주나요? (10년 간격)', 'How many gifts, 10 years apart?'), def: 2, options: opts(l, [['한 번에', 'One'], ['2번', 'Two'], ['3번', 'Three']]) },
    { id: 'rel', label: T(l, '받는 사람 기준 관계', 'Relationship, seen from the recipient'), def: 2, options: relOptions(l) },
  ],
  run: (v) => {
    const r = M.giftSplit(v.total, v.n, RELS[v.rel - 1] ?? 'none');
    return {
      head: [T(l, '나눠 주면 줄어드는 세금', 'Tax saved by splitting'), man(r.saving, l)],
      rows: [
        [T(l, `한 번에 줄 때 세금 (최고 구간 세율 ${pct(r.one.rate, l)})`, `Tax on a single gift (top bracket ${pct(r.one.rate, l)})`), man(r.one.due, l)],
        [T(l, `${num(r.k, l)}번에 나눌 때 1회분 세금 (최고 구간 세율 ${pct(r.each.rate, l)})`, `Tax on each of ${num(r.k, l)} gifts (top bracket ${pct(r.each.rate, l)})`), man(r.each.due, l)],
        [T(l, '나눠 줄 때 세금 합계', 'Total tax when split'), man(r.totalSplit, l)],
        [T(l, '모두 주는 데 걸리는 기간', 'Time needed to give it all'), T(l, r.years ? `${num(r.years, l)}년 넘게` : '바로', r.years ? `more than ${num(r.years, l)} years` : 'at once')],
      ],
      note: T(l, `참고용 추정입니다. 같은 사람에게서 ${P.sj.gift.aggregateYears}년 안에 받은 증여는 합쳐서 세율을 매기므로, 간격이 ${P.sj.gift.aggregateYears}년을 넘어야 공제와 낮은 세율을 다시 씁니다. 주는 사람이 ${P.sj.giftBackHeirYears}년 안에 사망하면 그 증여는 상속세 계산에 다시 들어갑니다. 기한 내 신고 세액공제를 반영했습니다.`, `An estimate. Gifts from the same person within ${P.sj.gift.aggregateYears} years are added up, so the gap must exceed ${P.sj.gift.aggregateYears} years to reuse the deduction and the low brackets. If the giver dies within ${P.sj.giftBackHeirYears} years, the gift is added back for inheritance tax. The on-time filing credit is included.`),
      sources: T(l, '상속세 및 증여세법 제13조, 제26조, 제47조, 제53조, 제56조, 제69조', 'Inheritance and Gift Tax Act arts. 13, 26, 47, 53, 56, 69'),
    };
  },
});
