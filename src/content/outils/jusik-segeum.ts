import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const parGain = (h: Helpers) => [250, 500, 1000, 3000, 5000, 10000].map((man) => { const r = h.M.stock({ foreign: man * 1e4, major: 0, kospi: 0, kosdaq: 0, dividends: 0 }); return [h.man(man * 1e4), h.man(r.fBase), h.man(r.gainsTax), p0(h, r.gainsTax / (man * 1e4), 1)]; });

export default defineGuide({
  id: 'jusik-segeum', group: 'jip', order: 5, mini: 'jusik-segeum',
  related: ['yangdo-sodeukse', 'jeungyeose', 'sangsokse'],
  sources: ['so104', 'so103', 'sor157', 'st5', 'nt5', 'so14', 'jt104', 'js103'],
  ko: {
    slug: 'jusik-segeum', nav: '주식 세금 계산기', card: '해외주식 양도세, 거래세, 배당세를 한 번에',
    title: '주식 세금 계산기 2026: 양도세·거래세·배당세',
    description: '주식 세금 계산기 2026: 해외주식 양도차익, 국내주식 매도금액, 배당금을 넣으면 양도소득세 22%, 증권거래세, 배당 원천징수 15.4%를 한 번에 계산합니다.',
    h1: '주식 세금 계산기 2026: 올해 내 주식에 붙는 세금',
    intro: '주식 세금 계산기는 한 해 동안 주식으로 번 돈에 붙는 세 가지 세금을 모아 줍니다. 해외주식 양도차익, 국내주식을 판 금액, 받은 배당금을 넣어 보세요.',
    resume: (h) => {
      const K = h.P.stock; const X = h.P.exemple.valeurs; const r = h.M.stock({ foreign: X.foreign, major: 0, kospi: X.kospi, kosdaq: 0, dividends: X.dividends });
      return `개인이 주식으로 내는 세금은 셋입니다. 첫째, 양도소득세입니다. 해외주식은 한 해 동안의 이익과 손실을 합친 양도차익에서 기본공제 ${h.man(K.deduction)}을 빼고 ${p0(h, K.foreign)}, 지방소득세까지 ${p0(h, K.foreign * (1 + K.localRate))}를 냅니다. 국내 상장주식은 장내에서 파는 소액주주에게는 양도소득세가 없고, 한 종목을 지분 ${p0(h, K.majorKospi.share)}(코스닥 ${p0(h, K.majorKosdaq.share)}) 또는 ${h.man(K.majorKospi.value)} 이상 가진 대주주만 과세표준 ${h.man(K.major.upTo)}까지 ${p0(h, K.major.rate)}, 넘는 부분 ${p0(h, K.major.above)}를 냅니다. 둘째, 증권거래세입니다. 팔 때마다 이익과 상관없이 매도금액의 일정 비율을 떼는데, 코스피는 농어촌특별세를 합쳐 ${p0(h, K.trade.kospi + K.trade.kospiRural, 2)}, 코스닥은 ${p0(h, K.trade.kosdaq, 2)}입니다. 셋째, 배당소득세입니다. 받을 때 ${p0(h, K.withhold * (1 + K.localRate), 1)}가 원천징수되고, 이자와 배당을 합쳐 연 ${h.man(K.globalOver)}을 넘으면 다른 소득과 합쳐 다시 계산합니다. 예를 들어 해외주식으로 ${h.man(X.foreign)}을 벌고 코스피 주식을 ${h.man(X.kospi)}어치 팔고 배당 ${h.man(X.dividends)}을 받으면 세금은 모두 ${h.man(r.total)}입니다.`;
    },
    faqs: (h) => {
      const K = h.P.stock;
      return [
        { q: '국내 주식으로 번 돈에는 세금이 없나요?', a: `소액주주가 코스피·코스닥 시장에서 판 상장주식의 차익에는 양도소득세가 없습니다. 대신 팔 때마다 증권거래세를 냅니다. 손해를 보고 팔아도 거래세는 나갑니다. 대주주이거나, 상장주식을 장외에서 거래하거나, 비상장주식을 판 경우에는 양도소득세가 과세됩니다. 거래세는 증권사가 매도 대금에서 바로 떼므로 따로 신고할 필요가 없습니다.` },
        { q: '해외주식 손실은 이익에서 빼 주나요?', a: `같은 해에 판 해외주식의 이익과 손실은 합쳐서 계산합니다. 테슬라에서 1천만 원을 벌고 다른 종목에서 400만 원을 잃었다면 양도차익은 600만 원이고, 기본공제 ${h.man(K.deduction)}을 뺀 금액에 세금이 붙습니다. 손실을 다음 해로 넘길 수는 없습니다. 과세되는 국내주식 손익이 있으면 함께 통산합니다.` },
        { q: '해외주식 양도세는 언제 신고하나요?', a: `1월부터 12월까지 판 주식의 손익을 모아 다음 해 5월에 주소지 세무서나 홈택스에 확정신고하고 냅니다. 증권사가 무료 신고 대행을 해 주는 경우가 많습니다. 양도차익이 기본공제 ${h.man(K.deduction)} 이하라 낼 세금이 없어도 신고는 해 두는 것이 원칙입니다. 환율은 결제일 기준으로 환산합니다.` },
        { q: '배당을 많이 받으면 세율이 올라가나요?', a: `이자와 배당을 합쳐 한 해 ${h.man(K.globalOver)}까지는 ${p0(h, K.withhold * (1 + K.localRate), 1)} 원천징수로 끝납니다. 넘는 부분은 근로·사업소득 등과 합쳐 누진세율로 다시 계산하며, 이미 원천징수된 세금은 빼 줍니다. 요건을 갖춘 고배당 상장기업의 배당은 종합과세 대신 ${p0(h, K.highDiv[0].rate)}~${p0(h, K.highDiv[3].rate)}의 분리과세를 선택할 수 있는 특례가 있습니다.` },
      ];
    },
    body: (h) => {
      const K = h.P.stock;
      return `
<h2>주식 세금 계산기가 다루는 세 가지</h2>
${h.table(['세금', '누가', '세율', '언제'], [
  ['양도소득세 (해외주식)', '해외주식을 판 사람', `${h.man(K.deduction)} 공제 후 ${p0(h, K.foreign * (1 + K.localRate))}`, '다음 해 5월 신고'],
  ['양도소득세 (국내 대주주)', `지분 ${p0(h, K.majorKospi.share)} 또는 ${h.man(K.majorKospi.value)} 이상`, `${p0(h, K.major.rate)}~${p0(h, K.major.above)} + 지방소득세`, '반기 말일부터 2개월'],
  ['증권거래세', '국내주식을 판 모든 사람', `코스피 ${p0(h, K.trade.kospi + K.trade.kospiRural, 2)}, 코스닥 ${p0(h, K.trade.kosdaq, 2)}`, '팔 때 자동 징수'],
  ['배당소득세', '배당을 받은 사람', p0(h, K.withhold * (1 + K.localRate), 1), '받을 때 원천징수'],
])}
<h2>해외주식 양도차익별 세금</h2>
${h.table(['한 해 양도차익', '과세표준', '세금 (지방소득세 포함)', '차익 대비'], parGain(h), undefined, ['l', 'r', 'r', 'r'])}
<p>양도차익은 판 값에서 산 값과 수수료를 뺀 금액을 원화로 환산해 계산합니다. 기본공제 ${h.man(K.deduction)}은 주식 전체에 대해 한 해에 한 번입니다. 그래서 차익이 ${h.man(K.deduction)}을 넘지 않도록 해를 나눠 파는 사람이 많습니다.</p>
<h2>대주주 기준</h2>
<p>직전 사업연도 말에 한 종목을 코스피 ${p0(h, K.majorKospi.share)}, 코스닥 ${p0(h, K.majorKosdaq.share)}, 코넥스 ${p0(h, K.majorKonex.share)} 이상 또는 시가총액 ${h.man(K.majorKospi.value)} 이상 가지고 있으면 대주주입니다. 대주주가 1년 미만 보유한 중소기업 외 법인의 주식을 팔면 ${p0(h, K.major.short)}입니다. 대부분의 개인 투자자는 해당하지 않아, 계산기에서는 이 칸을 '더 입력하기' 안에 두었습니다.</p>
<h2>증권거래세는 손해를 봐도 냅니다</h2>
<p>증권거래세의 법정 세율은 더 높지만 시행령이 시장별로 낮춘 세율을 정합니다. 코스피는 거래세 ${p0(h, K.trade.kospi, 2)}에 농어촌특별세 ${p0(h, K.trade.kospiRural, 2)}가 붙어 합계 ${p0(h, K.trade.kospi + K.trade.kospiRural, 2)}, 코스닥은 ${p0(h, K.trade.kosdaq, 2)}, 코넥스는 ${p0(h, K.trade.konex, 2)}입니다. 1억 원어치를 팔면 코스피든 코스닥이든 ${h.man(1e8 * K.trade.kosdaq)}입니다. 살 때는 내지 않습니다.</p>
<h2>배당과 금융소득 종합과세</h2>
<p>배당을 받으면 소득세 ${p0(h, K.withhold)}와 그 ${p0(h, K.localRate)}인 지방소득세가 미리 떼입니다. 이자와 배당을 합친 금융소득이 한 해 ${h.man(K.globalOver)}을 넘으면 넘는 부분은 종합소득에 합산됩니다. 해외주식 배당은 현지에서 먼저 세금을 떼고, 그 세율이 ${p0(h, K.withhold)}보다 낮으면 차이만 국내에서 더 뗍니다.</p>
<h2>주식을 물려주거나 줄 때</h2>
<p>주식을 가족에게 주면 받는 사람이 ${h.a('jeungyeose', '증여세')}를 내고, 상속받으면 ${h.a('sangsokse', '상속세')} 과세가액에 들어갑니다. 상장주식은 기준일 전후 각 2개월 종가 평균으로 평가합니다. 증여받은 주식을 나중에 팔 때는 증여 당시 평가액이 취득가액이 됩니다.</p>
<h2>시행 중인 법 기준</h2>
<p>이 페이지의 세율은 ${h.date(h.P.retrieved_at)}에 확인한 소득세법, 증권거래세법 시행령(${h.date(h.P.sources.st5.published!)} 시행), 조세특례제한법 기준입니다. 주식 세제는 자주 바뀌므로 신고 전에 그해 세율을 다시 확인하십시오.</p>`;
    },
  },
  en: {
    slug: 'stock-tax', nav: 'Stock tax calculator', card: 'Gains tax, transaction tax and dividend tax in one place',
    title: 'Stock tax Korea 2026: gains, transaction, dividend tax',
    description: 'Stock tax in Korea 2026: enter foreign share gains, Korean share sales and dividends to get the 22% gains tax, the transaction tax and the 15.4% withholding.',
    h1: 'Stock tax in Korea 2026: what do I owe on my shares this year?',
    intro: 'Stock tax in Korea comes in three parts: tax on gains, a transaction tax on each sale, and tax on dividends. Enter your year’s figures to see all three.',
    resume: (h) => {
      const K = h.P.stock; const X = h.P.exemple.valeurs; const r = h.M.stock({ foreign: X.foreign, major: 0, kospi: X.kospi, kosdaq: 0, dividends: X.dividends });
      return `An individual investor in Korea meets three taxes on shares. First, capital gains tax: on foreign shares, the year’s net gain less a basic deduction of ${h.man(K.deduction)} is taxed at ${p0(h, K.foreign)}, or ${p0(h, K.foreign * (1 + K.localRate))} with local income tax. Listed Korean shares sold on the exchange by a small shareholder bear no gains tax; only a major shareholder, holding ${p0(h, K.majorKospi.share)} of a KOSPI company (${p0(h, K.majorKosdaq.share)} on KOSDAQ) or ${h.man(K.majorKospi.value)} in one stock, pays ${p0(h, K.major.rate)} up to a base of ${h.man(K.major.upTo)} and ${p0(h, K.major.above)} above. Second, the securities transaction tax, taken on every sale whatever the result: ${p0(h, K.trade.kospi + K.trade.kospiRural, 2)} on KOSPI including the rural development tax, and ${p0(h, K.trade.kosdaq, 2)} on KOSDAQ. Third, dividends are paid after ${p0(h, K.withhold * (1 + K.localRate), 1)} withholding, and above ${h.man(K.globalOver)} of interest and dividends a year the excess is taxed with other income. With ${h.man(X.foreign)} of foreign gains, ${h.man(X.kospi)} of KOSPI sales and ${h.man(X.dividends)} of dividends, the year’s total is ${h.man(r.total)}.`;
    },
    faqs: (h) => {
      const K = h.P.stock;
      return [
        { q: 'Are gains on Korean shares tax-free?', a: 'For a small shareholder selling listed shares on the KOSPI or KOSDAQ market, yes: no capital gains tax is charged. The securities transaction tax is still taken on every sale, even at a loss. Gains become taxable for a major shareholder, for listed shares traded off the exchange and for unlisted shares.' },
        { q: 'Can losses on foreign shares be set against gains?', a: `Gains and losses on foreign shares sold in the same calendar year are netted. A gain of ₩10 million on one stock and a loss of ₩4 million on another leave ₩6 million, taxed after the ${h.man(K.deduction)} deduction. Losses cannot be carried to a later year. Taxable gains or losses on Korean shares are netted in the same pool.` },
        { q: 'When is the tax on foreign shares declared?', a: `Sales from January to December are declared together in May of the following year, at the tax office or on Hometax; many brokers file for their clients free of charge. A return is expected even when the net gain is within the ${h.man(K.deduction)} deduction and no tax is due. Amounts are converted into won at the rate on each settlement date.` },
        { q: 'Does a foreign resident pay these taxes?', a: 'The rules on this page are those for a resident of Korea, whatever the nationality. A non-resident investing in Korean shares is taxed under different rules and often under a tax treaty, with withholding by the broker. If your tax residence is unclear, settle that point with the National Tax Service first.' },
      ];
    },
    body: (h) => {
      const K = h.P.stock;
      return `
<h2>Stock tax in Korea: the three taxes</h2>
${h.table(['Tax', 'Who', 'Rate', 'When'], [
  ['Capital gains (foreign shares)', 'Anyone selling foreign shares', `${p0(h, K.foreign * (1 + K.localRate))} above ${h.man(K.deduction)}`, 'Return in May of the next year'],
  ['Capital gains (major shareholder)', `${p0(h, K.majorKospi.share)} or ${h.man(K.majorKospi.value)} in one stock`, `${p0(h, K.major.rate)} to ${p0(h, K.major.above)} plus local tax`, 'Within 2 months of each half-year'],
  ['Transaction tax', 'Every seller of Korean shares', `KOSPI ${p0(h, K.trade.kospi + K.trade.kospiRural, 2)}, KOSDAQ ${p0(h, K.trade.kosdaq, 2)}`, 'Taken at each sale'],
  ['Dividend tax', 'Anyone receiving dividends', p0(h, K.withhold * (1 + K.localRate), 1), 'Withheld at payment'],
])}
<h2>Tax by net gain on foreign shares</h2>
${h.table(['Net gain for the year', 'Tax base', 'Tax (local tax included)', 'Share of the gain'], parGain(h), undefined, ['l', 'r', 'r', 'r'])}
<p>The gain is the sale price less the purchase price and fees, converted into won. The ${h.man(K.deduction)} deduction is given once a year for all shares, which is why some investors spread sales over two years.</p>
<h2>Who is a major shareholder</h2>
<p>A person holding, at the end of the previous business year, ${p0(h, K.majorKospi.share)} of a KOSPI company, ${p0(h, K.majorKosdaq.share)} on KOSDAQ or ${p0(h, K.majorKonex.share)} on KONEX, or shares in one stock worth ${h.man(K.majorKospi.value)} or more. A major shareholder selling shares of a company other than a small or medium enterprise within a year pays ${p0(h, K.major.short)}. Most individual investors are not concerned, so the field sits among the optional inputs.</p>
<h2>The transaction tax is due even at a loss</h2>
<p>The statutory rate is higher, but the decree sets lower rates by market: ${p0(h, K.trade.kospi, 2)} on KOSPI plus ${p0(h, K.trade.kospiRural, 2)} of rural development tax, ${p0(h, K.trade.kospi + K.trade.kospiRural, 2)} in all; ${p0(h, K.trade.kosdaq, 2)} on KOSDAQ; ${p0(h, K.trade.konex, 2)} on KONEX. Selling ₩100 million of shares costs ${h.man(1e8 * K.trade.kosdaq)} on either main market. Purchases are not taxed.</p>
<h2>Dividends and the financial income threshold</h2>
<p>Dividends are paid after income tax of ${p0(h, K.withhold)} and local income tax of ${p0(h, K.localRate)} of that. When interest and dividends together exceed ${h.man(K.globalOver)} in a year, the excess joins other income at progressive rates, with credit for the tax withheld. Dividends from eligible high-dividend listed companies can instead be taxed separately at ${p0(h, K.highDiv[0].rate)} to ${p0(h, K.highDiv[3].rate)} under a special provision. Foreign dividends are taxed at source first; Korea withholds only the difference when the foreign rate is below ${p0(h, K.withhold)}.</p>
<h2>Giving or inheriting shares</h2>
<p>Shares given to a relative bear ${h.a('jeungyeose', 'gift tax')} in the recipient’s hands, and inherited shares enter the estate for ${h.a('sangsokse', 'inheritance tax')}. Listed shares are valued at the average closing price over the two months before and after the date. When gifted shares are later sold, the value at the date of the gift is the purchase price.</p>
<h2>Based on the law in force</h2>
<p>Rates follow the Income Tax Act, the decree of the Securities Transaction Tax Act in force since ${h.date(h.P.sources.st5.published!)} and the Restriction of Special Taxation Act, as read on ${h.date(h.P.retrieved_at)}. Share taxation changes often: check the year’s rates again before filing.</p>`;
    },
  },
});
