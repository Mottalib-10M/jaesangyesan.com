import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, date, yesNo, U, X, champsDate, dateDe, BIG, type L } from './_kit';

/** 상속세 : 재산·빚·가족 구성 → 공제 → 세액 → 신고기한. */
export default (l: L): MiniSpec => ({
  title: T(l, '상속세 계산기', 'Inheritance tax calculator'),
  cta: '',
  exemple: (v) => T(l,
    `예: 재산 ${man(v.assets, l)}(금융재산 ${man(v.fin, l)}), 빚 ${man(v.debts, l)}, 배우자와 자녀 ${v.children}명이 상속`,
    `Example for an estate of ${man(v.assets, l)} (${man(v.fin, l)} in savings), ${man(v.debts, l)} of debt, a spouse and ${v.children} children`),
  inputs: [
    { id: 'assets', label: T(l, '남긴 재산 전체 (집·예금·주식 등)', 'Everything left (home, savings, shares)'), def: X.assets, unit: U(l), max: BIG, help: T(l, '시가 기준, 빚을 빼기 전 금액', 'Market value, before debts') },
    { id: 'debts', label: T(l, '갚아야 할 빚 (대출·보증금 등)', 'Debts (loans, tenant deposits)'), def: X.debts, unit: U(l), max: BIG },
    { id: 'sp', label: T(l, '배우자가 살아 있나요?', 'Is the spouse alive?'), def: 1, options: yesNo(l) },
    { id: 'spGets', label: T(l, '배우자가 실제로 받는 재산', 'What the spouse actually receives'), def: X.spGets, unit: U(l), max: BIG, showIf: (v) => v.sp === 1, help: T(l, '5억 원보다 적어도 5억 원은 공제됩니다', 'At least ₩500 million is deducted even if less') },
    { id: 'children', label: T(l, '자녀 수', 'Number of children'), def: X.children, max: 20 },
    { id: 'fin', label: T(l, '그중 예금·주식 등 금융재산 (금융 빚을 뺀 금액)', 'Of which savings and shares, net of bank debt'), def: X.fin, unit: U(l), max: BIG, avance: true },
    { id: 'gifts', label: T(l, '사망 전 10년 안에 상속인에게 미리 준 재산', 'Gifts to heirs in the 10 years before death'), def: 0, unit: U(l), max: BIG, avance: true },
    { id: 'funeral', label: T(l, '장례비 (봉안시설 제외)', 'Funeral costs (excluding the columbarium)'), def: 0, unit: U(l), max: BIG, avance: true, help: T(l, `0으로 두어도 ${man(P.sj.funeral.min, l)}은 빼 줍니다 (증빙 없이 인정되는 금액). 증빙이 있으면 ${man(P.sj.funeral.max, l)}까지`, `Even at 0, ${man(P.sj.funeral.min, l)} is deducted (allowed without receipts); up to ${man(P.sj.funeral.max, l)} with receipts`) },
    { id: 'minorYears', label: T(l, '미성년 자녀가 19세가 될 때까지 남은 햇수 (합계)', 'Years until each minor child turns 19 (total)'), def: 0, max: 200, avance: true },
    { id: 'cohab', label: T(l, '10년 넘게 함께 산 자녀가 물려받는 1주택 가액', 'Home inherited by a child who lived there 10+ years'), def: 0, unit: U(l), max: BIG, avance: true },
    ...champsDate(l, 'd', T(l, '돌아가신 날', 'Date of death'), T(l, '신고 마지막 날은 이 날짜로 정해집니다', 'The filing deadline is counted from this date')),
  ],
  run: (v) => {
    const r = M.inheritance({ assets: v.assets, fin: v.fin, debts: v.debts, funeral: v.funeral, giftsHeirs: v.gifts, spouse: v.sp === 1, spouseGets: v.spGets, children: Math.round(v.children), minorYears: v.minorYears, cohab: v.cohab });
    const limite = M.endOfMonthPlus(dateDe(v, 'd'), P.sj.inheritMonths);
    const rows: Array<[string, string]> = [
      [T(l, '남긴 재산 − 빚', 'Assets − debts'), man(v.assets - v.debts, l)],
      [T(l, v.funeral > 0 ? '장례비 공제' : '장례비 공제 (증빙 없이 인정되는 금액)', v.funeral > 0 ? 'Funeral costs' : 'Funeral costs (allowed without receipts)'), `− ${man(r.funeral, l)}`],
    ];
    if (v.gifts > 0) rows.push([T(l, '사망 전 10년 안에 미리 준 재산', 'Gifts in the 10 years before death'), `+ ${man(v.gifts, l)}`]);
    rows.push(
      [T(l, '세금을 매기는 재산 (과세가액)', 'Estate subject to tax'), man(r.value, l)],
      [T(l, r.lump === P.sj.lump ? '누구나 빼 주는 금액 (일괄공제)' : '기초공제 + 인적공제', r.lump === P.sj.lump ? 'Lump-sum deduction (everyone)' : 'Basic and personal deductions'), `− ${man(r.lump, l)}`],
    );
    if (v.sp === 1) rows.push([T(l, '배우자가 받는 몫 공제', 'Spouse deduction'), `− ${man(r.spouse, l)}`]);
    if (r.fin > 0) rows.push([T(l, '예금·주식 공제 (금융재산)', 'Savings and shares deduction'), `− ${man(r.fin, l)}`]);
    if (r.cohab > 0) rows.push([T(l, '함께 산 집 공제 (동거주택)', 'Shared-home deduction'), `− ${man(r.cohab, l)}`]);
    if (r.deductions < r.wanted) rows.push([T(l, '공제 한도 (세금을 매기는 재산까지)', 'Deductions capped at the estate'), man(r.deductions, l)]);
    rows.push(
      [T(l, '공제 뒤 남은 금액 (과세표준)', 'Left after deductions (tax base)'), man(r.base, l)],
      [T(l, `세율을 곱한 세금 (가장 높은 구간 ${pct(r.rate, l)})`, `Tax at the rates (top bracket ${pct(r.rate, l)})`), man(r.tax, l)],
      [T(l, `기한 안에 신고하면 깎아 주는 금액 (${pct(P.sj.filingCredit, l)})`, `Off for filing on time (${pct(P.sj.filingCredit, l)})`), `− ${man(r.credit, l)}`],
      [T(l, '신고·납부 기한', 'Filing and payment deadline'), date(limite, l)],
    );
    const zero = r.due <= 0;
    return {
      head: [T(l, '낼 상속세 (기한 안에 신고할 때)', 'Inheritance tax due (filed on time)'), man(r.due, l)],
      alert: zero && r.base <= 0
        ? T(l, `세금이 0원인 이유: 빼 주는 금액 ${man(r.wanted, l)}이 세금을 매기는 재산 ${man(r.value, l)}보다 커서 남는 금액이 없습니다.`, `Why ₩0: the deductions (${man(r.wanted, l)}) are larger than the estate subject to tax (${man(r.value, l)}), so nothing is left to tax.`)
        : T(l, `재산에서 빚과 장례비를 빼고 공제 ${man(r.deductions, l)}을 뺀 ${man(r.base, l)}에 세율을 곱했습니다.`, `Assets less debts and funeral costs, less ${man(r.deductions, l)} of deductions, leaves ${man(r.base, l)}; the rates apply to that.`),
      ensuite: zero ? { texte: T(l, `이 계산으로는 낼 상속세가 없습니다. 이때도 신고서를 내야 하는지는 이 계산기가 판단하지 않습니다. ${date(limite, l)} 전에 돌아가신 분의 주소지를 관할하는 세무서나 국세상담센터(국번 없이 126)에 물어보세요.`, `On these figures no inheritance tax is due. This calculator does not decide whether a return is still needed: before ${date(limite, l)}, ask the tax office for the deceased’s address or the National Tax Service on 126.`) } : undefined,
      rows,
      note: T(l,
        '참고용 추정입니다. 부동산 평가, 사전증여 때 낸 증여세, 가업·영농상속공제, 장애인공제는 넣지 않았습니다. 배우자 공제는 실제로 나눈 금액과 법정상속분 한도 가운데 작은 금액입니다.',
        'An estimate. Property valuation, gift tax already paid on earlier gifts, family-business and disability deductions are left out. The spouse deduction is the lower of what the spouse receives and the statutory-share limit.'),
      sources: T(l, '상속세 및 증여세법 제13조, 제14조, 제18조~제24조, 제26조, 제67조, 제69조; 같은 법 시행령 제9조', 'Inheritance and Gift Tax Act arts. 13, 14, 18 to 24, 26, 67, 69; Enforcement Decree art. 9'),
    };
  },
});
