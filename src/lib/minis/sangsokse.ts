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
    { id: 'funeral', label: T(l, '장례비 (봉안시설 제외)', 'Funeral costs (excluding the columbarium)'), def: 0, unit: U(l), max: BIG, avance: true, help: T(l, '증빙이 없어도 최소 금액은 인정됩니다', 'A minimum is allowed without receipts') },
    { id: 'minorYears', label: T(l, '미성년 자녀가 19세가 될 때까지 남은 햇수 (합계)', 'Years until each minor child turns 19 (total)'), def: 0, max: 200, avance: true },
    { id: 'cohab', label: T(l, '10년 넘게 함께 산 자녀가 물려받는 1주택 가액', 'Home inherited by a child who lived there 10+ years'), def: 0, unit: U(l), max: BIG, avance: true },
    ...champsDate(l, 'd', T(l, '돌아가신 날', 'Date of death')).map((c) => ({ ...c, avance: true })),
  ],
  run: (v) => {
    const r = M.inheritance({ assets: v.assets, fin: v.fin, debts: v.debts, funeral: v.funeral, giftsHeirs: v.gifts, spouse: v.sp === 1, spouseGets: v.spGets, children: Math.round(v.children), minorYears: v.minorYears, cohab: v.cohab });
    const limite = M.endOfMonthPlus(dateDe(v, 'd'), P.sj.inheritMonths);
    const rows: Array<[string, string]> = [
      [T(l, '상속세 과세가액 (재산 − 빚 − 장례비 + 사전증여)', 'Taxable estate (assets − debts − funeral + earlier gifts)'), man(r.value, l)],
      [T(l, r.lump === P.sj.lump ? '일괄공제' : '기초공제 + 인적공제', r.lump === P.sj.lump ? 'Lump-sum deduction' : 'Basic and personal deductions'), `− ${man(r.lump, l)}`],
    ];
    if (v.sp === 1) rows.push([T(l, '배우자 상속공제', 'Spouse deduction'), `− ${man(r.spouse, l)}`]);
    if (r.fin > 0) rows.push([T(l, '금융재산 상속공제', 'Financial assets deduction'), `− ${man(r.fin, l)}`]);
    if (r.cohab > 0) rows.push([T(l, '동거주택 상속공제', 'Shared-home deduction'), `− ${man(r.cohab, l)}`]);
    rows.push(
      [T(l, '과세표준', 'Tax base'), man(r.base, l)],
      [T(l, `산출세액 (최고 구간 세율 ${pct(r.rate, l)})`, `Tax before credit (top bracket ${pct(r.rate, l)})`), man(r.tax, l)],
      [T(l, `기한 내 신고 세액공제 (${pct(P.sj.filingCredit, l)})`, `Credit for filing on time (${pct(P.sj.filingCredit, l)})`), `− ${man(r.credit, l)}`],
      [T(l, '신고·납부 기한', 'Filing and payment deadline'), date(limite, l)],
    );
    return {
      head: [T(l, '낼 상속세 (기한 안에 신고할 때)', 'Inheritance tax due (filed on time)'), man(r.due, l)],
      rows,
      note: T(l,
        '참고용 추정입니다. 부동산 평가, 사전증여 때 낸 증여세, 가업·영농상속공제, 장애인공제는 넣지 않았습니다. 배우자 공제는 실제로 나눈 금액과 법정상속분 한도 가운데 작은 금액입니다.',
        'An estimate. Property valuation, gift tax already paid on earlier gifts, family-business and disability deductions are left out. The spouse deduction is the lower of what the spouse receives and the statutory-share limit.'),
      sources: T(l, '상속세 및 증여세법 제13조, 제14조, 제18조~제24조, 제26조, 제67조, 제69조; 같은 법 시행령 제9조', 'Inheritance and Gift Tax Act arts. 13, 14, 18 to 24, 26, 67, 69; Enforcement Decree art. 9'),
    };
  },
});
