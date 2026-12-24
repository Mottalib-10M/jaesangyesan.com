import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, pct, num, yesNo, U, X, opts, date, BIG, type L } from './_kit';

/** 양도소득세 (주택) : 비과세 12억, 고가주택 안분, 장기보유특별공제, 세율, 지방소득세. */
export default (l: L): MiniSpec => ({
  title: T(l, '주택 양도소득세 계산기', 'Home capital gains tax calculator'),
  cta: '',
  exemple: (v) => T(l, `예: ${man(v.buy, l)}에 사서 ${num(v.holdY, l)}년 보유·거주한 집을 ${man(v.sell, l)}에 파는 경우`, `Example for a home bought for ${man(v.buy, l)}, owned and lived in for ${num(v.holdY, l)} years, sold for ${man(v.sell, l)}`),
  inputs: [
    { id: 'sell', label: T(l, '파는 가격', 'Sale price'), def: X.sell, unit: U(l), max: BIG },
    { id: 'buy', label: T(l, '샀던 가격', 'Purchase price'), def: X.buy, unit: U(l), max: BIG },
    { id: 'holdY', label: T(l, '보유 기간', 'Years owned'), def: X.holdY, unit: T(l, '년', 'years'), max: 80 },
    { id: 'liveY', label: T(l, '실제로 살았던 기간 (거주 기간)', 'Years lived in'), def: X.holdY, unit: T(l, '년', 'years'), max: 80 },
    { id: 'homes', label: T(l, '파는 날 우리 세대가 가진 집은 모두 몇 채인가요?', 'How many homes does the household own on the sale date?'), def: 0, choisir: T(l, '집이 몇 채인지 고르세요', 'Choose the number of homes'), options: opts(l, [['1채', 'One'], ['2채', 'Two'], ['3채 이상', 'Three or more']]) },
    { id: 'acq', label: T(l, '살 때 조정대상지역이었나요?', 'Was it in a designated adjustment area when bought?'), def: 0, options: yesNo(l), showIf: (v) => v.homes === 1, help: T(l, '조정대상지역은 정부가 집값이 많이 오른다고 지정한 지역입니다. 구청이나 국토교통부 공고에서 확인할 수 있습니다. 그렇다면 2년 이상 살아야 비과세됩니다', 'A designated adjustment area is an area the government has designated because prices are rising fast; the district office or the Ministry of Land notice tells you. If so, two years of residence are needed for the exemption') },
    { id: 'adj', label: T(l, '파는 집이 조정대상지역에 있나요?', 'Is the home in a designated adjustment area?'), def: 0, options: yesNo(l), showIf: (v) => v.homes > 1, help: T(l, '정부가 집값이 많이 오른다고 지정한 지역입니다. 구청이나 국토교통부 공고에서 확인할 수 있습니다', 'An area the government has designated because prices are rising fast; the district office or the Ministry of Land notice tells you') },
    { id: 'costs', label: T(l, '필요경비 (중개수수료, 취득세, 공사비 등)', 'Deductible costs (agent fees, acquisition tax, works)'), def: 0, unit: U(l), max: BIG, avance: true },
  ],
  run: (v) => {
    const r = M.cgt({ buy: v.buy, sell: v.sell, costs: v.costs, holdY: v.holdY, liveY: v.liveY, homes: v.homes, adj: v.adj === 1, needLive: v.acq === 1 });
    const rows: Array<[string, string]> = [[T(l, '번 돈 (판 값 − 샀던 값 − 필요경비, 양도차익)', 'Gain (sale − purchase − costs)'), man(r.gain, l)]];
    if (r.exempt) rows.push([T(l, '1세대 1주택 비과세', 'Single-home exemption'), T(l, `${man(P.cgt.exemptPrice, l)} 이하라 세금이 없습니다`, `No tax: the price does not exceed ${man(P.cgt.exemptPrice, l)}`)]);
    else {
      if (r.share < 1) rows.push([T(l, `세금이 붙는 부분 (${man(P.cgt.exemptPrice, l)}을 넘는 몫 ${pct(r.share, l, 1)})`, `Taxable gain (share above ${man(P.cgt.exemptPrice, l)}, ${pct(r.share, l, 1)})`), man(r.taxableGain, l)]);
      rows.push([T(l, `오래 보유·거주해서 빼 주는 금액 (장기보유 특별공제 ${pct(r.ltRate, l)})`, `Long-term holding deduction (${pct(r.ltRate, l)})`), `− ${man(r.lt, l)}`],
        [T(l, '누구나 빼 주는 금액 (기본공제)', 'Basic deduction'), `− ${man(P.cgt.basicDeduction, l)}`],
        [T(l, '공제 뒤 남은 금액 (과세표준)', 'Left after deductions (tax base)'), man(r.base, l)],
        [T(l, `양도소득세 (가장 높은 구간 ${pct(r.rate, l)})`, `Capital gains tax (top bracket ${pct(r.rate, l)})`), man(r.tax, l)],
        [T(l, `지방소득세 (${pct(P.cgt.localRate, l)})`, `Local income tax (${pct(P.cgt.localRate, l)})`), man(r.local, l)]);
    }
    const out: ReturnType<MiniSpec['run']> = {
      head: [T(l, '낼 세금 (양도소득세 + 지방소득세)', 'Tax due (capital gains tax + local income tax)'), r.exempt ? T(l, '0원 (비과세)', '₩0 (exempt)') : man(r.total, l)],
      alert: r.exempt
        ? T(l, `세금이 없는 이유: 1세대 1주택을 ${man(P.cgt.exemptPrice, l)} 이하에 팔면 비과세입니다.`, `Why no tax: a single home sold for ${man(P.cgt.exemptPrice, l)} or less is exempt.`)
        : r.share < 1 ? T(l, `1세대 1주택이라 판 값 가운데 ${man(P.cgt.exemptPrice, l)}을 넘는 몫(${pct(r.share, l, 1)})의 차익에만 세금이 붙습니다.`, `As a single home, only the share of the gain above ${man(P.cgt.exemptPrice, l)} (${pct(r.share, l, 1)}) is taxed.`) : undefined,
      ensuite: r.exempt ? { texte: T(l, '비과세여도 신고서를 내야 하는지는 이 계산기가 판단하지 않습니다. 관할 세무서나 국세상담센터(국번 없이 126)에 물어보세요.', 'This calculator does not decide whether a return is needed when the sale is exempt: ask your tax office or the National Tax Service on 126.') } : undefined,
      rows,
      note: T(l,
        '2026년 규정으로 계산한 참고용 추정입니다. 2027년에 파는 집에 바뀌는 점은 아래 본문에 있습니다. 일시적 2주택, 상속주택 특례, 감면은 넣지 않았습니다. 신고·납부는 판 달의 말일부터 2개월 안에 합니다.',
        'An estimate under the 2026 rules; what changes for sales in 2027 is explained further down. Temporary two-home relief, inherited-home rules and reductions are left out. File within two months of the end of the month of sale.'),
      sources: T(l, '소득세법 제55조, 제89조, 제95조, 제103조, 제104조; 같은 법 시행령 제154조, 제160조, 제167조의3, 제167조의10; 지방세법 제103조의3', 'Income Tax Act arts. 55, 89, 95, 103, 104; Enforcement Decree arts. 154, 160, 167-3, 167-10; Local Tax Act art. 103-3'),
    };
    if (r.heavy) out.alert = T(l, `다주택 중과: ${date(P.cgt.surcharge.suspendedUntil, l)}까지 판 집에만 중과 배제가 적용되었습니다. 그 뒤에 파는 조정대상지역 주택은 세율이 ${pct(r.heavy, l)}포인트 올라가고 장기보유 특별공제가 없습니다.`, `Multi-home surcharge: the suspension covered sales up to ${date(P.cgt.surcharge.suspendedUntil, l)}. After that date, a home in a designated area bears ${pct(r.heavy, l)} extra points and no long-term deduction.`);
    return out;
  },
});
