import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, date, yesNo, U, X, opts, champsDate, dateDe, BIG, type L } from './_kit';

export const RELS: M.GiftRel[] = ['spouse', 'ascAdult', 'ascMinor', 'desc', 'otherKin', 'none'];
export const relOptions = (l: L) => opts(l, [['배우자에게서', 'My spouse'], ['부모·조부모에게서 (나는 성인)', 'Parent, grandparent (me: adult)'], ['부모·조부모에게서 (나는 미성년자)', 'Parent, grandparent (me: minor)'], ['자녀·손자녀에게서', 'My child or grandchild'], ['형제자매·4촌 이내 친족에게서', 'Sibling or close relative'], ['친족이 아닌 사람에게서', 'Someone unrelated']]);

/** 증여세 : 관계 → 공제, 10년 합산, 혼인·출산 공제, 할증, 신고기한. */
export default (l: L): MiniSpec => ({
  title: T(l, '증여세 계산기', 'Gift tax calculator'),
  cta: '',
  exemple: (v) => T(l, `예: 성인 자녀가 부모에게서 ${man(v.amount, l)}을 받는 경우`, `Example for an adult child who receives ${man(v.amount, l)} from a parent`),
  inputs: [
    { id: 'rel', label: T(l, '누구에게서 받나요?', 'Who is giving?'), def: 2, options: relOptions(l) },
    { id: 'amount', label: T(l, '이번에 받는 금액', 'Amount received now'), def: X.gift, unit: U(l), max: BIG },
    { id: 'prior', label: T(l, '같은 사람에게서 지난 10년 동안 받은 금액', 'Received from the same person in the last 10 years'), def: 0, unit: U(l), max: BIG, help: T(l, '아버지와 어머니는 같은 사람으로 봅니다', 'A father and mother count as one giver') },
    { id: 'marriage', label: T(l, '혼인·출산 공제로 쓸 금액', 'Marriage or childbirth deduction used'), def: 0, unit: U(l), max: P.sj.gift.marriage, showIf: (v) => v.rel === 2, avance: true, help: T(l, '혼인신고 전후 2년, 출생·입양 후 2년 안에 받을 때', 'Within 2 years of the marriage, birth or adoption') },
    { id: 'skip', label: T(l, '조부모가 손자녀에게 주나요?', 'Grandparent to grandchild?'), def: 0, options: yesNo(l), avance: true, showIf: (v) => v.rel === 2 || v.rel === 3 },
    ...champsDate(l, 'd', T(l, '받은 날', 'Date of the gift'), T(l, '신고 마지막 날은 이 날짜로 정해집니다', 'The filing deadline is counted from this date'), undefined, 0),
  ],
  run: (v) => {
    const r = M.gift({ rel: RELS[v.rel - 1] ?? 'none', amount: v.amount, prior: v.prior, marriage: v.marriage, skip: v.skip === 1, minorBig: v.rel === 3 });
    const limite = M.endOfMonthPlus(dateDe(v, 'd'), P.sj.giftMonths);
    const rows: Array<[string, string]> = [[T(l, '받은 금액 (10년 안에 같은 사람에게서 받은 금액 포함)', 'Amount received (with the same giver’s gifts in the last 10 years)'), man(v.amount + v.prior, l)], [T(l, '세금 없이 받을 수 있는 금액 (증여재산공제, 10년 합산)', 'Tax-free allowance (per 10 years)'), `− ${man(r.ded, l)}`]];
    if (r.marriage > 0) rows.push([T(l, '혼인·출산 공제', 'Marriage or childbirth deduction'), `− ${man(r.marriage, l)}`]);
    rows.push([T(l, '공제 뒤 남은 금액 (과세표준)', 'Left after the allowance (tax base)'), man(r.base, l)], [T(l, `세율을 곱한 세금 (가장 높은 구간 ${pct(r.rate, l)})`, `Tax at the rates (top bracket ${pct(r.rate, l)})`), man(r.taxAll, l)]);
    if (r.taxPrior > 0) rows.push([T(l, '앞서 받은 증여분의 세액', 'Tax attributable to earlier gifts'), `− ${man(r.taxPrior, l)}`]);
    if (r.surcharge > 0) rows.push([T(l, '세대를 건너뛴 증여 할증', 'Generation-skipping surcharge'), `+ ${man(r.surcharge, l)}`]);
    rows.push([T(l, `기한 안에 신고하면 깎아 주는 금액 (${pct(P.sj.filingCredit, l)})`, `Off for filing on time (${pct(P.sj.filingCredit, l)})`), `− ${man(r.credit, l)}`],
      [T(l, '신고·납부 기한', 'Filing and payment deadline'), date(limite, l)]);
    const zero = r.due <= 0;
    return {
      alert: zero && r.base <= 0
        ? T(l, `세금이 0원인 이유: 받은 금액이 세금 없이 받을 수 있는 금액 ${man(r.ded + r.marriage, l)} 안에 있습니다.`, `Why ₩0: the amount is within the tax-free allowance of ${man(r.ded + r.marriage, l)}.`)
        : T(l, `받은 금액에서 세금 없이 받을 수 있는 금액 ${man(r.ded + r.marriage, l)}을 뺀 ${man(r.base, l)}에 세율을 곱했습니다.`, `The amount less the ${man(r.ded + r.marriage, l)} tax-free allowance leaves ${man(r.base, l)}; the rates apply to that.`),
      ensuite: zero ? { texte: T(l, `이 계산으로는 낼 증여세가 없습니다. 이때도 신고서를 내야 하는지는 이 계산기가 판단하지 않습니다. ${date(limite, l)} 전에 받는 사람의 주소지를 관할하는 세무서나 국세상담센터(국번 없이 126)에 물어보세요.`, `On these figures no gift tax is due. This calculator does not decide whether a return is still needed: before ${date(limite, l)}, ask the tax office for the recipient’s address or the National Tax Service on 126.`) } : undefined,
      head: [T(l, '낼 증여세 (기한 안에 신고할 때)', 'Gift tax due (filed on time)'), man(r.due, l)],
      rows,
      note: T(l, '참고용 추정입니다. 앞서 받은 증여는 지금과 같은 규칙으로 세금을 냈다고 보고 계산합니다. 부동산은 평가 방법에 따라 금액이 달라집니다.', 'An estimate. Earlier gifts are assumed to have been taxed under today’s rules. Real estate depends on how it is valued.'),
      sources: T(l, '상속세 및 증여세법 제47조, 제53조, 제53조의2, 제56조, 제57조, 제68조, 제69조', 'Inheritance and Gift Tax Act arts. 47, 53, 53-2, 56, 57, 68, 69'),
    };
  },
});
