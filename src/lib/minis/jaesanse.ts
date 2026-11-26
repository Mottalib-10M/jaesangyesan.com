import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, date, yesNo, U, X, BIG, type L } from './_kit';

/** 재산세 (주택) : 공정시장가액비율, 표준세율 / 1세대 1주택 특례세율, 도시지역분, 지방교육세, 7월·9월. */
export default (l: L): MiniSpec => ({
  title: T(l, '주택 재산세 계산기', 'Home property tax calculator'),
  cta: '',
  exemple: (v) => T(l, `예: 공시가격 ${man(v.gongsi, l)}인 아파트 한 채 (1세대 1주택)`, `Example for one flat with an official price of ${man(v.gongsi, l)}, the household’s only home`),
  inputs: [
    { id: 'gongsi', label: T(l, '주택 공시가격', 'Official price of the home'), def: X.gongsi, unit: U(l), max: BIG, help: T(l, '부동산공시가격알리미에서 확인합니다', 'Shown on the official price portal') },
    { id: 'one', label: T(l, '1세대 1주택인가요?', 'Is it the household’s only home?'), def: 1, options: yesNo(l) },
  ],
  run: (v) => {
    const r = M.jaesanse(v.gongsi, v.one === 1);
    return {
      head: [T(l, '올해 재산세 (도시지역분·지방교육세 포함)', 'This year’s property tax (urban levy and education tax included)'), man(r.total, l)],
      rows: [
        [T(l, `과세표준 (공시가격 × ${pct(r.ratio, l)})`, `Tax base (official price × ${pct(r.ratio, l)})`), man(r.base, l)],
        [T(l, r.special ? '재산세 (1세대 1주택 특례세율)' : '재산세 (표준세율)', r.special ? 'Property tax (single-home reduced rates)' : 'Property tax (standard rates)'), man(r.tax, l)],
        [T(l, `도시지역분 (과세표준 × ${pct(P.js.city, l, 2)})`, `Urban area levy (base × ${pct(P.js.city, l, 2)})`), man(r.city, l)],
        [T(l, `지방교육세 (재산세의 ${pct(P.js.edu, l)})`, `Local education tax (${pct(P.js.edu, l)} of the property tax)`), man(r.edu, l)],
        [T(l, '7월 16일 ~ 31일에 낼 금액', 'Due 16 to 31 July'), man(r.july, l)],
        [T(l, '9월 16일 ~ 30일에 낼 금액', 'Due 16 to 30 September'), man(r.september, l)],
      ],
      note: T(l, `참고용 추정입니다. 지역자원시설세와 과세표준 상한(전년 대비 ${pct(P.js.baseCap, l)} 안팎), 세부담 상한은 넣지 않았습니다. 1세대 1주택 특례세율은 ${date(P.js.oneUntil, l)}까지 성립한 납세의무에만 적용됩니다.`, `An estimate. The regional resource facility tax and the caps on the base (about ${pct(P.js.baseCap, l)} a year) and on the bill are left out. The single-home reduced rates apply only to tax liabilities arising up to ${date(P.js.oneUntil, l)}.`),
      sources: T(l, '지방세법 제110조, 제111조, 제111조의2, 제112조, 제114조, 제115조, 제151조; 같은 법 시행령 제109조', 'Local Tax Act arts. 110, 111, 111-2, 112, 114, 115, 151; Enforcement Decree art. 109'),
    };
  },
});
