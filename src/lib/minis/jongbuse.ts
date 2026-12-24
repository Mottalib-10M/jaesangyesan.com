import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, num, yesNo, U, X, opts, BIG, type L } from './_kit';

/** 주택분 종합부동산세 : 공제 12억 / 9억, 공정시장가액비율, 세율, 재산세 공제(추정), 세액공제, 농특세. */
export default (l: L): MiniSpec => ({
  title: T(l, '종합부동산세 계산기 (주택)', 'Comprehensive real estate holding tax calculator (housing)'),
  cta: '',
  exemple: (v) => T(l, `예: 공시가격 ${man(v.jbGongsi, l)}인 집 한 채를 ${num(v.holdY, l)}년 보유한 ${num(v.age, l)}세 1세대 1주택자`, `Example for a ${num(v.age, l)}-year-old single-home owner, official price ${man(v.jbGongsi, l)}, owned for ${num(v.holdY, l)} years`),
  inputs: [
    { id: 'jbGongsi', label: T(l, '내 명의 주택의 공시가격 합계', 'Total official price of homes in my name'), def: X.jbGongsi, unit: U(l), max: BIG, help: T(l, '6월 1일 기준, 사람별로 합산합니다', 'As of 1 June, added up per person') },
    { id: 'one', label: T(l, '1세대 1주택자인가요?', 'One household, one home?'), def: 1, options: yesNo(l) },
    { id: 'homes', label: T(l, '가진 집 수', 'Number of homes'), def: 1, options: opts(l, [['2채 이하', 'Two or fewer'], ['3채 이상', 'Three or more']]), showIf: (v) => v.one === 0 },
    { id: 'age', label: T(l, '나이 (만)', 'Age'), def: 65, max: 120, showIf: (v) => v.one === 1 },
    { id: 'holdY', label: T(l, '보유 기간', 'Years owned'), def: X.holdY, unit: T(l, '년', 'years'), max: 80, showIf: (v) => v.one === 1 },
  ],
  run: (v) => {
    const r = M.jongbuse({ gongsi: v.jbGongsi, one: v.one === 1, homes: v.one === 1 ? 1 : v.homes === 2 ? 3 : 2, age: v.age, holdY: v.holdY });
    const rows: Array<[string, string]> = [
      [T(l, '공제금액', 'Allowance'), `− ${man(r.ded, l)}`],
      [T(l, `과세표준 (초과분 × ${pct(P.jb.ratio, l)})`, `Tax base (excess × ${pct(P.jb.ratio, l)})`), man(r.base, l)],
      [T(l, '세율을 적용한 세액', 'Tax at the schedule'), man(r.gross, l)],
      [T(l, '이미 낸 재산세와 겹치는 부분 공제 (추정)', 'Offset for property tax on the same base (approx.)'), `− ${man(r.offset, l)}`],
    ];
    if (v.one === 1) rows.push([T(l, `고령자·장기보유 세액공제 (${pct(r.creditRate, l)})`, `Age and holding credits (${pct(r.creditRate, l)})`), `− ${man(r.credit, l)}`]);
    rows.push([T(l, '종합부동산세', 'Holding tax'), man(r.tax, l)], [T(l, `농어촌특별세 (${pct(P.jb.rural, l)})`, `Special rural development tax (${pct(P.jb.rural, l)})`), man(r.rural, l)], [T(l, '납부 기간', 'Payment window'), T(l, '12월 1일 ~ 12월 15일', '1 to 15 December')]);
    return {
      head: [T(l, '12월에 낼 종합부동산세 (농어촌특별세 포함)', 'Holding tax due in December (rural tax included)'), man(r.total, l)],
      rows,
      note: T(l, `2026년분 참고용 추정입니다. 2027년분의 바뀌는 점은 아래 본문에 있습니다. 재산세 공제는 집 여러 채를 한 채처럼 보고 어림한 값이라 고지서와 다를 수 있습니다. 전년 대비 세부담 상한(${pct(P.jb.capRatio, l)})과 부부 공동명의 특례는 넣지 않았습니다.`, `An estimate for the 2026 tax; the 2027 changes are explained further down. The property tax offset treats several homes as one, so the bill may differ. The cap on year-on-year increases (${pct(P.jb.capRatio, l)}) and the joint-ownership election are left out.`),
      sources: T(l, '종합부동산세법 제8조, 제9조, 제10조, 제16조; 같은 법 시행령 제2조의4, 제4조의3; 농어촌특별세법 제5조', 'Comprehensive Real Estate Holding Tax Act arts. 8, 9, 10, 16; Enforcement Decree arts. 2-4, 4-3; Act on Special Rural Development Tax art. 5'),
    };
  },
});
