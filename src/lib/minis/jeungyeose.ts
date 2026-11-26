import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, date, yesNo, U, X, opts, champsDate, dateDe, BIG, type L } from './_kit';

export const RELS: M.GiftRel[] = ['spouse', 'ascAdult', 'ascMinor', 'desc', 'otherKin', 'none'];
export const relOptions = (l: L) => opts(l, [['배우자에게서', 'From my spouse'], ['부모·조부모에게서 (나는 성인)', 'From a parent or grandparent (I am an adult)'], ['부모·조부모에게서 (나는 미성년자)', 'From a parent or grandparent (I am a minor)'], ['자녀·손자녀에게서', 'From my child or grandchild'], ['형제자매·4촌 이내 친족에게서', 'From a sibling or close relative'], ['친족이 아닌 사람에게서', 'From someone unrelated']]);

/** 증여세 : 관계 → 공제, 10년 합산, 혼인·출산 공제, 할증, 신고기한. */
export default (l: L): MiniSpec => ({
  title: T(l, '증여세 계산기', 'Gift tax calculator'),
  cta: '',
  exemple: (v) => T(l, `예: 성인 자녀가 부모에게서 ${man(v.amount, l)}을 받는 경우`, `Example for an adult child who receives ${man(v.amount, l)} from a parent`),
  inputs: [
    { id: 'rel', label: T(l, '누구에게서 받나요?', 'Who is giving?'), def: 2, options: relOptions(l) },
    { id: 'amount', label: T(l, '이번에 받는 금액', 'Amount received now'), def: X.gift, unit: U(l), max: BIG },
    { id: 'prior', label: T(l, '같은 사람에게서 지난 10년 동안 받은 금액', 'Received from the same person in the last 10 years'), def: 0, unit: U(l), max: BIG, help: T(l, '아버지와 어머니는 같은 사람으로 봅니다', 'A father and mother count as one giver') },
    { id: 'marriage', label: T(l, '혼인·출산 공제로 쓸 금액', 'Marriage or childbirth deduction used'), def: 0, unit: U(l), max: P.sj.gift.marriage, showIf: (v) => v.rel === 2, help: T(l, '혼인신고 전후 2년, 출생·입양 후 2년 안에 받을 때', 'Within 2 years of the marriage, birth or adoption') },
    { id: 'skip', label: T(l, '조부모가 손자녀에게 주나요?', 'Grandparent to grandchild?'), def: 0, options: yesNo(l), avance: true, showIf: (v) => v.rel === 2 || v.rel === 3 },
    ...champsDate(l, 'd', T(l, '받은 날', 'Date of the gift')).map((c) => ({ ...c, avance: true })),
  ],
  run: (v) => {
    const r = M.gift({ rel: RELS[v.rel - 1] ?? 'none', amount: v.amount, prior: v.prior, marriage: v.marriage, skip: v.skip === 1, minorBig: v.rel === 3 });
    const rows: Array<[string, string]> = [[T(l, '증여재산공제 (10년 동안 합쳐서)', 'Gift deduction (per 10 years)'), `− ${man(r.ded, l)}`]];
    if (r.marriage > 0) rows.push([T(l, '혼인·출산 공제', 'Marriage or childbirth deduction'), `− ${man(r.marriage, l)}`]);
    rows.push([T(l, '과세표준 (10년 합산)', 'Tax base (10-year total)'), man(r.base, l)], [T(l, `세율 (최고 구간 ${pct(r.rate, l)})을 적용한 세액`, `Tax at the schedule (top bracket ${pct(r.rate, l)})`), man(r.taxAll, l)]);
    if (r.taxPrior > 0) rows.push([T(l, '앞서 받은 증여분의 세액', 'Tax attributable to earlier gifts'), `− ${man(r.taxPrior, l)}`]);
    if (r.surcharge > 0) rows.push([T(l, '세대를 건너뛴 증여 할증', 'Generation-skipping surcharge'), `+ ${man(r.surcharge, l)}`]);
    rows.push([T(l, `기한 내 신고 세액공제 (${pct(P.sj.filingCredit, l)})`, `Credit for filing on time (${pct(P.sj.filingCredit, l)})`), `− ${man(r.credit, l)}`],
      [T(l, '신고·납부 기한', 'Filing and payment deadline'), date(M.endOfMonthPlus(dateDe(v, 'd'), P.sj.giftMonths), l)]);
    return {
      head: [T(l, '낼 증여세 (기한 안에 신고할 때)', 'Gift tax due (filed on time)'), man(r.due, l)],
      rows,
      note: T(l, '참고용 추정입니다. 앞서 받은 증여는 지금과 같은 규칙으로 세금을 냈다고 보고 계산합니다. 부동산은 평가 방법에 따라 금액이 달라집니다.', 'An estimate. Earlier gifts are assumed to have been taxed under today’s rules. Real estate depends on how it is valued.'),
      sources: T(l, '상속세 및 증여세법 제47조, 제53조, 제53조의2, 제56조, 제57조, 제68조, 제69조', 'Inheritance and Gift Tax Act arts. 47, 53, 53-2, 56, 57, 68, 69'),
    };
  },
});
