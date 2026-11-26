import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, yesNo, U, X, opts, BIG, type L } from './_kit';

/** 주택 취득세 (매매) : 1 % ~ 3 %, 다주택 중과, 생애최초 감면, 지방교육세, 농어촌특별세. */
export default (l: L): MiniSpec => ({
  title: T(l, '주택 취득세 계산기 (매매)', 'Home acquisition tax calculator (purchase)'),
  cta: '',
  exemple: (v) => T(l, `예: ${man(v.price, l)}짜리 아파트를 사는 경우`, `Example for buying a ${man(v.price, l)} flat`),
  inputs: [
    { id: 'price', label: T(l, '사는 가격', 'Purchase price'), def: X.home, unit: U(l), max: BIG },
    { id: 'n', label: T(l, '이 집을 사면 우리 세대가 가진 집은 모두 몇 채가 되나요?', 'How many homes will the household own after this purchase?'), def: 0, choisir: T(l, '집이 몇 채가 되는지 고르세요', 'Choose the number of homes'), options: opts(l, [['1채', 'One'], ['2채', 'Two'], ['3채', 'Three'], ['4채 이상', 'Four or more']]) },
    { id: 'adj', label: T(l, '사는 집이 조정대상지역에 있나요?', 'Is the home in a designated adjustment area?'), def: 0, options: yesNo(l), showIf: (v) => v.n >= 2, help: T(l, '정부가 집값이 많이 오른다고 지정한 지역입니다. 구청이나 국토교통부 공고에서 확인할 수 있습니다', 'An area the government has designated because prices are rising fast; the district office or the Ministry of Land notice tells you') },
    { id: 'first', label: T(l, '생애 처음 사는 집인가요?', 'First home you have ever bought?'), def: 0, options: yesNo(l), showIf: (v) => v.n === 1 },
    { id: 'over85', label: T(l, '전용면적이 85㎡를 넘나요?', 'Is the floor area over 85 m²?'), def: 0, options: yesNo(l) },
  ],
  run: (v) => {
    const r = M.acquisition({ price: v.price, homesAfter: v.n, adj: v.adj === 1, first: v.first === 1, over85: v.over85 === 1 });
    const rows: Array<[string, string]> = [[T(l, `취득세 (세율 ${pct(r.rate, l, 2)}${r.heavy ? ', 중과' : ''})`, `Acquisition tax (${pct(r.rate, l, 2)}${r.heavy ? ', surcharged' : ''})`), man(r.tax, l)]];
    if (r.relief > 0) rows.push([T(l, '생애최초 주택 감면', 'First-home relief'), `− ${man(r.relief, l)}`]);
    rows.push([T(l, '지방교육세', 'Local education tax'), man(r.edu, l)], [T(l, '농어촌특별세', 'Special rural development tax'), v.over85 === 1 ? man(r.rural, l) : T(l, '0원 (85㎡ 이하)', '₩0 (85 m² or less)')]);
    return {
      head: [T(l, '취득세 합계 (지방교육세·농어촌특별세 포함)', 'Total acquisition taxes (education and rural taxes included)'), man(r.total, l)],
      rows,
      note: T(l, `참고용 추정입니다. 잔금일부터 60일 안에 신고·납부합니다. 생애최초 감면은 ${man(P.acq.first.maxPrice, l)} 이하 주택에 최대 ${man(P.acq.first.relief, l)}이며, 감면받은 세액에 붙는 부가세는 고지서 기준입니다. 일시적 2주택과 지방 저가주택 특례는 넣지 않았습니다.`, `An estimate. File and pay within 60 days of the balance payment. First-home relief is capped at ${man(P.acq.first.relief, l)} for homes up to ${man(P.acq.first.maxPrice, l)}; surtaxes on the relieved amount follow the bill. Temporary two-home and low-value regional exceptions are left out.`),
      sources: T(l, '지방세법 제11조, 제13조의2, 제151조; 지방세특례제한법 제36조의3; 농어촌특별세법 제4조, 제5조', 'Local Tax Act arts. 11, 13-2, 151; Restriction of Special Local Taxation Act art. 36-3; Act on Special Rural Development Tax arts. 4, 5'),
    };
  },
});
