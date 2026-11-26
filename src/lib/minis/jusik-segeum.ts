import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, won, pct, U, X, BIG, type L } from './_kit';

const K = P.stock;
/** 주식 세금 : 해외주식·대주주 양도소득세, 증권거래세, 배당 원천징수. */
export default (l: L): MiniSpec => ({
  title: T(l, '주식 세금 계산기 (양도세·거래세·배당세)', 'Stock tax calculator (gains, transaction tax, dividends)'),
  cta: '',
  exemple: (v) => T(l, `예: 해외주식으로 ${man(v.foreign, l)}을 벌고, 코스피 주식을 ${man(v.kospi, l)}어치 팔고, 배당 ${man(v.dividends, l)}을 받은 해`, `Example for a year with ${man(v.foreign, l)} of gains on foreign shares, ${man(v.kospi, l)} of KOSPI sales and ${man(v.dividends, l)} of dividends`),
  inputs: [
    { id: 'foreign', label: T(l, '해외주식 양도차익 (1년 손익 합계)', 'Net gain on foreign shares this year'), def: X.foreign, unit: U(l), max: BIG },
    { id: 'kospi', label: T(l, '코스피 주식 매도금액', 'KOSPI shares sold (amount)'), def: X.kospi, unit: U(l), max: BIG },
    { id: 'kosdaq', label: T(l, '코스닥 주식 매도금액', 'KOSDAQ shares sold (amount)'), def: 0, unit: U(l), max: BIG },
    { id: 'dividends', label: T(l, '받은 배당금 (세전)', 'Dividends received (gross)'), def: X.dividends, unit: U(l), max: BIG },
    { id: 'major', label: T(l, '대주주인 국내 상장주식 양도차익', 'Gain on listed Korean shares as a major shareholder'), def: 0, unit: U(l), max: BIG, avance: true, help: T(l, '종목당 지분 1%(코스닥 2%) 또는 50억 원 이상일 때만', 'Only with 1% (KOSDAQ 2%) or ₩5 billion in one stock') },
  ],
  run: (v) => {
    const r = M.stock({ foreign: v.foreign, major: v.major, kospi: v.kospi, kosdaq: v.kosdaq, dividends: v.dividends });
    const rows: Array<[string, string]> = [
      [T(l, `해외주식 양도소득세 (${man(K.deduction, l)} 공제 후 ${pct(K.foreign * (1 + K.localRate), l)})`, `Tax on foreign share gains (${pct(K.foreign * (1 + K.localRate), l)} above ${man(K.deduction, l)})`), man((r.fTax) * (1 + K.localRate), l)],
    ];
    if (v.major > 0) rows.push([T(l, '대주주 양도소득세 (지방소득세 포함)', 'Major shareholder gains tax (local tax included)'), man(r.mTax * (1 + K.localRate), l)]);
    rows.push(
      [T(l, `증권거래세 (코스피 ${pct(K.trade.kospi + K.trade.kospiRural, l, 2)}, 코스닥 ${pct(K.trade.kosdaq, l, 2)})`, `Transaction tax (KOSPI ${pct(K.trade.kospi + K.trade.kospiRural, l, 2)}, KOSDAQ ${pct(K.trade.kosdaq, l, 2)})`), won(r.trade, l)],
      [T(l, `배당소득 원천징수 (${pct(K.withhold * (1 + K.localRate), l, 1)})`, `Dividend withholding (${pct(K.withhold * (1 + K.localRate), l, 1)})`), won(r.div, l)],
    );
    return {
      head: [T(l, '올해 주식 세금 합계', 'Total tax on shares this year'), man(r.total, l)],
      rows,
      alert: r.global ? T(l, `배당과 이자를 합쳐 ${man(K.globalOver, l)}을 넘으면 넘는 부분은 다른 소득과 합쳐 종합과세됩니다. 이 계산에는 원천징수분만 들어 있습니다.`, `Above ${man(K.globalOver, l)} of dividends and interest, the excess is taxed with your other income. Only the withholding is counted here.`) : undefined,
      note: T(l, '참고용 추정입니다. 소액주주가 장내에서 판 국내 상장주식의 차익에는 양도소득세가 없고 거래세만 냅니다. 해외주식 양도세는 다음 해 5월에 신고합니다. 코스피 거래세에는 농어촌특별세가 포함되어 있습니다. 환율과 수수료는 넣지 않았습니다.', 'An estimate. Small shareholders pay no gains tax on listed Korean shares sold on the exchange, only the transaction tax. Foreign share gains are declared the following May. The KOSPI rate includes the rural development tax. Exchange rates and fees are left out.'),
      sources: T(l, '소득세법 제14조, 제94조, 제103조, 제104조, 제129조; 같은 법 시행령 제157조; 증권거래세법 제8조 및 같은 법 시행령 제5조; 농어촌특별세법 제5조; 지방세법 제103조의3', 'Income Tax Act arts. 14, 94, 103, 104, 129; Enforcement Decree art. 157; Securities Transaction Tax Act art. 8 and Decree art. 5; Act on Special Rural Development Tax art. 5; Local Tax Act art. 103-3'),
    };
  },
});
