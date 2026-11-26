import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, date, yesNo, U, X, opts, champsDate, dateDe, BIG, type L } from './_kit';

const frac = (x: number, l: L) => { for (let d = 1; d <= 60; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return T(l, `${d}분의 ${n}`, `${n}/${d}`); } return String(x); };
/** 유류분 : 기초재산 × 법정상속분 × 1/2 (직계존속 1/3), 부족액, 청구 기한. */
export default (l: L): MiniSpec => ({
  title: T(l, '유류분 계산기', 'Forced share (yuryubun) calculator'),
  cta: '',
  exemple: (v) => T(l, `예: 재산 ${man(v.estate, l)}, 빚 ${man(v.debts, l)}을 남긴 고인이 유언으로 한 사람에게 모두 준 경우 (배우자와 자녀 ${v.children}명)`, `Example for an estate of ${man(v.estate, l)} with ${man(v.debts, l)} of debt, all willed to one person, with a spouse and ${v.children} children`),
  inputs: [
    { id: 'me', label: T(l, '나는 고인의', 'I am the deceased’s'), def: 0, choisir: T(l, '고인과의 관계를 고르세요', 'Choose your relationship'), options: opts(l, [['자녀', 'Child'], ['배우자', 'Spouse'], ['부모', 'Parent']]) },
    { id: 'estate', label: T(l, '사망 당시 재산', 'Assets at death'), def: X.assets, unit: U(l), max: BIG },
    { id: 'gifts', label: T(l, '더해지는 생전 증여', 'Lifetime gifts added back'), def: 0, unit: U(l), max: BIG, help: T(l, '사망 전 1년 안의 증여, 상속인이 받은 증여', 'Gifts in the last year; gifts to heirs') },
    { id: 'debts', label: T(l, '고인의 빚', 'Debts of the deceased'), def: X.debts, unit: U(l), max: BIG },
    { id: 'sp', label: T(l, '배우자가 살아 있나요?', 'Is the spouse alive?'), def: 1, options: yesNo(l) },
    { id: 'children', label: T(l, '자녀 수', 'Number of children'), def: X.children, max: 20 },
    { id: 'parents', label: T(l, '살아 계신 부모 수', 'Living parents'), def: 0, max: 2, showIf: (v) => v.children === 0 },
    { id: 'got', label: T(l, '내가 받은(받을) 재산', 'What I received or will receive'), def: 0, unit: U(l), max: BIG, help: T(l, '상속분, 유증, 생전에 받은 증여 모두', 'Inheritance, bequest and lifetime gifts') },
    ...champsDate(l, 'd', T(l, '돌아가신 날', 'Date of death')).map((c) => ({ ...c, avance: true })),
    ...champsDate(l, 'k', T(l, '증여·유언 사실을 안 날', 'Day you learned of the gift or will')).map((c) => ({ ...c, avance: true })),
  ],
  run: (v) => {
    const me = (['child', 'spouse', 'parent'] as const)[v.me - 1] ?? 'child';
    const r = M.forcedShare({ estate: v.estate, gifts: v.gifts, debts: v.debts, me, spouse: v.sp === 1 || me === 'spouse', children: Math.round(v.children), parents: me === 'parent' ? Math.max(1, v.parents) : v.parents, received: v.got });
    const t = M.forcedDeadlines(dateDe(v, 'k'), dateDe(v, 'd'));
    if (r.share === 0) return { head: [T(l, '내 유류분', 'My forced share'), T(l, '없음', 'None')], rows: [], vide: false,
      note: T(l, '자녀가 있으면 부모는 상속인이 아니어서 유류분이 없습니다. 형제자매는 2024년 4월 25일 헌법재판소 결정 이후 유류분 권리자가 아닙니다.', 'Parents are not heirs when there are children, so they have no forced share. Siblings have had none since the Constitutional Court’s decision of 25 April 2024.') };
    return {
      head: [T(l, '내 유류분', 'My forced share'), man(r.forced, l)],
      rows: [
        [T(l, '유류분 계산의 기초재산 (재산 + 증여 − 빚)', 'Base (assets + gifts − debts)'), man(r.base, l)],
        [T(l, '내 법정상속분', 'My statutory share'), frac(r.share, l)],
        [T(l, '유류분 비율', 'Forced-share fraction'), frac(r.frac, l)],
        [T(l, '부족한 금액 (청구할 수 있는 돈)', 'Shortfall (what I can claim)'), man(r.shortfall, l)],
        [T(l, `청구 기한: 안 날부터 ${P.civil.forcedKnowYears}년`, `Deadline: ${P.civil.forcedKnowYears} year from the day I learned`), date(t.known, l)],
        [T(l, `청구 기한: 사망일부터 ${P.civil.forcedMaxYears}년`, `Long-stop: ${P.civil.forcedMaxYears} years from the death`), date(t.max, l)],
      ],
      note: T(l, '참고용 추정입니다. 두 기한 가운데 먼저 오는 날이 지나면 청구할 수 없습니다. 2026년 3월 17일 이후 개시된 상속은 부족분을 돈으로 청구하고, 청구한 날부터 이자가 붙습니다. 재산 평가와 기여분에 따라 금액이 달라집니다.', 'An estimate. The claim is lost after the earlier of the two dates. For successions opened from 17 March 2026 the shortfall is claimed in money, with interest from the day of the claim. Valuation and contribution shares change the amount.'),
      sources: T(l, '민법 제1008조, 제1009조, 제1112조~제1118조', 'Civil Act arts. 1008, 1009, 1112 to 1118'),
    };
  },
});
