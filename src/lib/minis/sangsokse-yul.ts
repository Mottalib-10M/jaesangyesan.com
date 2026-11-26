import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, U, X, opts, BIG, type L } from './_kit';

/** 상속세율 : 과세표준 → 구간 세율, 누진공제, 실효세율, 세대생략 할증. */
export default (l: L): MiniSpec => ({
  title: T(l, '상속세율·누진공제 계산기', 'Inheritance tax rate and bracket calculator'),
  cta: '',
  exemple: (v) => T(l, `예: 공제를 모두 뺀 과세표준이 ${man(v.base, l)}인 상속`, `Example for an estate whose tax base, after all deductions, is ${man(v.base, l)}`),
  inputs: [
    { id: 'base', label: T(l, '과세표준 (공제를 뺀 뒤 금액)', 'Tax base (after deductions)'), def: X.base, unit: U(l), max: BIG },
    { id: 'skip', label: T(l, '자녀를 건너뛰고 손자녀가 상속받나요?', 'Does a grandchild inherit instead of the child?'), def: 1, options: opts(l, [['아니요', 'No'], ['예', 'Yes'], ['예, 미성년 손자녀가 20억 원 넘게', 'Yes, a minor grandchild, over ₩2 billion']]) },
  ],
  run: (v) => {
    const m = M.marginal(v.base, P.sj.bareme);
    const s = v.skip === 3 ? P.sj.skip.rateMinorBig : v.skip === 2 ? P.sj.skip.rate : 0;
    const tax = m.tax * (1 + s);
    const rows: Array<[string, string]> = [
      [T(l, '적용되는 가장 높은 구간 세율', 'Top bracket reached'), pct(m.rate, l)],
      [T(l, '누진공제액 (과세표준 × 세율에서 빼는 금액)', 'Progressive deduction (taken off base × rate)'), man(m.deduct, l)],
      [T(l, '실효세율 (세액 ÷ 과세표준)', 'Effective rate (tax ÷ base)'), pct(v.base > 0 ? tax / v.base : 0, l, 1)],
    ];
    if (s) rows.push([T(l, `세대를 건너뛴 상속 할증 (${pct(s, l)})`, `Generation-skipping surcharge (${pct(s, l)})`), `+ ${man(m.tax * s, l)}`]);
    rows.push([T(l, `기한 내 신고 후 낼 세금 (${pct(P.sj.filingCredit, l)} 공제)`, `Due after the on-time filing credit (${pct(P.sj.filingCredit, l)})`), man(tax * (1 - P.sj.filingCredit), l)]);
    return {
      head: [T(l, '상속세 산출세액', 'Inheritance tax before credits'), man(tax, l)],
      rows,
      note: T(l, '할증은 손자녀가 받는 재산에 해당하는 세액에만 붙습니다. 여기서는 전부 손자녀가 받는다고 보고 계산했습니다. 자녀가 먼저 사망해 손자녀가 대신 상속받는 경우(대습상속)는 할증이 없습니다.', 'The surcharge applies only to the tax on what the grandchild receives; here the grandchild is assumed to receive everything. No surcharge when the grandchild inherits in place of a child who died first.'),
      sources: T(l, '상속세 및 증여세법 제26조, 제27조, 제69조', 'Inheritance and Gift Tax Act arts. 26, 27, 69'),
    };
  },
});
