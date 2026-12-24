import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const table2 = (h: Helpers) => [3, 4, 5, 6, 7, 8, 9, 10].map((y) => { const C = h.P.cgt.lt2; return [h.lang === 'ko' ? `${y}년` : `${y} years`, p0(h, y * C.perYear), p0(h, y * C.perYear), p0(h, 2 * y * C.perYear)]; });
const parPrix = (h: Helpers) => [12, 13, 15, 20, 30].map((eok) => { const X = h.P.exemple.valeurs; const r = h.M.cgt({ buy: X.buy, sell: eok * 1e8, holdY: X.holdY, liveY: X.holdY, homes: 1 }); const m = h.M.cgt({ buy: X.buy, sell: eok * 1e8, holdY: X.holdY, liveY: 0, homes: 2 }); return [h.man(eok * 1e8), h.man(r.taxableGain), h.man(r.total), h.man(m.total)]; });

export default defineGuide({
  id: 'yangdo-sodeukse', group: 'jip', order: 3, mini: 'yangdo-sodeukse',
  related: ['chwideukse', 'jaesanse', 'jongbuse', 'jeungyeose'],
  sources: ['so89', 'sor154', 'so95', 'sor160', 'so104', 'sor167', 'so103', 'so55', 'js103'],
  ko: {
    slug: 'yangdo-sodeukse', nav: '양도소득세 계산기', card: '집을 팔 때 비과세 여부와 낼 세금',
    title: '양도소득세 계산기 2026: 1주택 비과세·장특공',
    description: '양도소득세 계산기 2026: 산 값, 판 값, 보유·거주 기간, 주택 수를 넣으면 1세대 1주택 비과세, 장기보유 특별공제, 다주택 중과를 반영한 세금을 계산합니다.',
    h1: '양도소득세 계산기 2026: 집을 팔면 세금이 얼마일까',
    intro: '양도소득세 계산기에 산 값과 판 값, 보유한 기간을 넣어 보세요. 1세대 1주택 비과세에 해당하는지, 아니라면 얼마를 내는지 지방소득세까지 계산합니다.',
    resume: (h) => {
      const C = h.P.cgt; const X = h.P.exemple.valeurs; const r = h.M.cgt({ buy: X.buy, sell: X.sell, holdY: X.holdY, liveY: X.holdY, homes: 1 });
      return `집을 팔 때 내는 양도소득세는 판 값에서 산 값과 필요경비를 뺀 양도차익에 매깁니다. 1세대가 집 한 채를 ${C.exemptHoldYears}년 이상 보유하고 팔면 판 값 ${h.man(C.exemptPrice)}까지는 세금이 없습니다. 조정대상지역에서 취득한 집은 ${C.exemptLiveYears}년 이상 살아야 합니다. 판 값이 ${h.man(C.exemptPrice)}을 넘으면 넘는 비율만큼의 차익만 과세합니다. 여기서 장기보유 특별공제를 뺍니다. 1세대 1주택자가 ${C.exemptLiveYears}년 이상 살았다면 보유 1년에 ${p0(h, C.lt2.perYear)}, 거주 1년에 ${p0(h, C.lt2.perYear)}씩 최대 ${p0(h, 2 * C.lt2.max)}, 그 밖에는 ${C.lt1.from}년부터 해마다 ${p0(h, C.lt1.perYear)}씩 최대 ${p0(h, C.lt1.max)}입니다. 기본공제 ${h.man(C.basicDeduction)}을 빼고 ${p0(h, C.bareme[0].rate)}~${p0(h, C.bareme[7].rate)} 세율을 적용하며, 세액의 ${p0(h, C.localRate)}를 지방소득세로 더 냅니다. 예를 들어 ${h.man(X.buy)}에 사서 ${X.holdY}년 살던 집을 ${h.man(X.sell)}에 팔면 낼 세금은 ${h.man(r.total)}입니다. 신고와 납부는 판 달의 말일부터 2개월 안에 주소지 세무서에 합니다.`;
    },
    faqs: (h) => {
      const C = h.P.cgt;
      return [
        { q: '1세대 1주택인데 12억 원을 넘게 팔면 전부 과세되나요?', a: `아닙니다. 판 값에서 ${h.man(C.exemptPrice)}을 넘는 비율만큼의 차익만 과세합니다. ${h.man(15e8)}에 팔았다면 차익의 ${p0(h, (15e8 - C.exemptPrice) / 15e8)}만 과세 대상입니다. 그 금액에서 다시 장기보유 특별공제를 빼므로, 오래 살던 집은 실제 세금이 차익에 비해 훨씬 적습니다. 판 값이 높을수록 과세되는 비율도 커집니다. 계산기는 이 금액을 결과의 과세되는 양도차익 줄에 따로 보여 줍니다.` },
        { q: '2년 거주 요건은 모든 집에 적용되나요?', a: `비과세를 받으려면 ${C.exemptHoldYears}년 보유가 기본이고, 취득할 때 조정대상지역에 있던 집은 보유 기간 중 ${C.exemptLiveYears}년 이상 거주해야 합니다. 거주하지 않았어도 비과세 요건이 되는 집이 있지만, 그 경우 장기보유 특별공제는 표 1(연 ${p0(h, C.lt1.perYear)})이 적용되어 공제가 작아집니다. 취득 당시 조정대상지역이었는지는 취득일 기준 공고로 확인합니다.` },
        { q: '다주택 중과는 지금 적용되나요?', a: `조정대상지역의 주택을 2주택 이상 보유한 세대가 팔 때 세율에 ${p0(h, C.surcharge.two)}포인트(3주택 이상 ${p0(h, C.surcharge.three)}포인트)를 더하고 장기보유 특별공제를 배제하는 규정입니다. 보유 2년 이상 주택에 대한 중과 배제는 ${h.date(C.surcharge.suspendedUntil)}까지 양도한 집(그날까지 계약하고 정해진 기간 안에 잔금을 치른 경우 포함)에 적용되었습니다.` },
        { q: '상속받은 집을 팔 때 산 값은 얼마로 보나요?', a: '상속받은 집의 취득가액은 상속개시일 현재 상속세 및 증여세법에 따라 평가한 가액입니다. 아파트처럼 시세가 분명하면 대개 사망일 전후의 매매사례가액이나 감정가액이 됩니다. 상속세 신고 때 낮게 평가하면 상속세는 줄지만 나중에 팔 때 양도차익이 커진다는 점을 함께 따져야 합니다. 그래서 상속 당시의 평가 자료를 보관해 두어야 합니다.' },
      ];
    },
    body: (h) => {
      const C = h.P.cgt; const X = h.P.exemple.valeurs;
      return `
<h2>양도소득세 계산기의 계산 순서</h2>
<ol>
<li>양도차익 = 판 값 − 산 값 − 필요경비(취득세, 중개수수료, 자본적 지출).</li>
<li>1세대 1주택 비과세 요건이 되면 판 값 ${h.man(C.exemptPrice)}까지 비과세, 넘으면 차익 × (판 값 − ${h.man(C.exemptPrice)}) ÷ 판 값만 과세.</li>
<li>장기보유 특별공제를 뺍니다.</li>
<li>기본공제 ${h.man(C.basicDeduction)}(연 1회)을 뺀 과세표준에 세율을 적용합니다.</li>
<li>세액의 ${p0(h, C.localRate)}를 지방소득세로 더합니다.</li>
</ol>
<h2>장기보유 특별공제: 표 1과 표 2</h2>
<p>보유 ${C.lt1.from}년 이상인 집에 적용합니다. 일반적인 경우(표 1)는 ${C.lt1.from}년에 ${p0(h, C.lt1.start)}, 그 뒤 1년마다 ${p0(h, C.lt1.perYear)}씩 늘어 ${C.lt1.maxYears}년 이상이면 ${p0(h, C.lt1.max)}입니다. 1세대 1주택으로서 ${C.exemptLiveYears}년 이상 거주한 집(표 2)은 보유 기간과 거주 기간을 따로 계산해 더합니다. 거주 2년 이상 3년 미만은 ${p0(h, C.lt2.liveTwo)}입니다.</p>
${h.table(['기간', '보유 공제율', '거주 공제율', '둘 다 채우면'], table2(h), `표 2 · ${h.src('so95')}`, ['l', 'r', 'r', 'r'])}
<h2>판 값에 따른 세금</h2>
<p>${h.man(X.buy)}에 사서 ${X.holdY}년 보유한 집입니다. 왼쪽은 그 기간 내내 살았던 1세대 1주택, 오른쪽은 살지 않은 2주택자(조정대상지역 밖)입니다.</p>
${h.table(['판 값', '1주택: 과세되는 차익', '1주택: 낼 세금', '2주택: 낼 세금'], parPrix(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>세율</h2>
<p>과세표준 ${h.man(C.bareme[0].upTo!)} 이하 ${p0(h, C.bareme[0].rate)}부터 ${h.man(C.bareme[6].upTo!)} 초과 ${p0(h, C.bareme[7].rate)}까지 여덟 구간의 기본세율을 씁니다. 보유 기간이 짧으면 단일세율이 됩니다. 주택을 1년 미만 보유하고 팔면 ${p0(h, C.shortHome.under1)}, 1년 이상 2년 미만이면 ${p0(h, C.shortHome.under2)}이며, 기본세율로 계산한 세액과 비교해 큰 쪽을 냅니다.</p>
<h2>다주택 중과와 2026년 5월 9일</h2>
<p>조정대상지역에 있는 집을 2주택 이상인 세대가 팔면 기본세율에 ${p0(h, C.surcharge.two)}포인트, 3주택 이상이면 ${p0(h, C.surcharge.three)}포인트를 더하고 장기보유 특별공제를 적용하지 않습니다. 보유 2년 이상 주택은 한동안 중과 대상에서 빠져 있었지만, 그 배제는 ${h.date(C.surcharge.suspendedUntil)}까지 양도한 주택이 기준입니다. 그날까지 매매계약을 맺고 계약금을 받은 뒤 정해진 기간 안에 양도한 경우에도 배제됩니다. 지금 다주택 상태로 조정대상지역의 집을 파신다면 계산기에서 '조정대상지역'을 '예'로 놓고 보십시오. 내 집이 조정대상지역인지는 국토교통부 공고로 확인해야 합니다.</p>
<h2>신고와 납부</h2>
<p>잔금을 받은 날(또는 등기 접수일 가운데 빠른 날)이 속한 달의 말일부터 2개월 안에 주소지 세무서에 예정신고를 하고 냅니다. 비과세라도 판 값이 ${h.man(C.exemptPrice)}을 넘으면 신고해야 합니다. 집을 사는 쪽의 세금은 ${h.a('chwideukse', '취득세 계산기')}에 있습니다.</p>
<h2>2027년에 파는 집: 공포된 개정</h2>
<p>소득세법 개정 법률이 2026년 12월 22일 공포되어(<a href="https://www.law.go.kr/lsInfoP.do?lsiSeq=292829">법률 제22151호</a>) 2027년 1월 1일 이후 파는 집부터 다음이 달라집니다.</p>
<ul>
<li>다주택 중과: 시행령으로 정하는 조정대상지역 주택은 더하는 세율이 2027년에 팔면 5%포인트(3주택 이상 10%포인트), 2028년에 팔면 10%포인트(3주택 이상 15%포인트)입니다. 그 밖에는 ${p0(h, C.surcharge.two)}포인트와 ${p0(h, C.surcharge.three)}포인트가 그대로입니다(제104조).</li>
<li>2026년 5월 10일부터 12월 31일 사이에 판 같은 주택도, 2027년 1월 1일 이후에 예정신고나 확정신고를 하면 5%포인트(3주택 이상 10%포인트)를 적용합니다(부칙 제14조).</li>
<li>10년 이상 거주한 1세대 1주택을 30억 원 이하에 팔면 기본공제가 연 250만 원에서 2,500만 원으로 늘어납니다(제103조).</li>
</ul>
<p>비과세 기준 12억 원과 장기보유 특별공제율은 2027년에도 같습니다. 장기보유 특별공제가 거주 기간 중심의 공제로 바뀌는 것은 2028년 1월 1일 이후 파는 집부터입니다. 완화된 중과세율을 받을 주택의 범위를 정하는 시행령은 2026년 12월 24일 현재 공포되지 않아, 이 계산기는 2026년 규정으로만 계산합니다.</p>`;
    },
  },
  en: {
    slug: 'capital-gains-tax', nav: 'Capital gains tax (home)', card: 'Exemption and tax due when a home is sold',
    title: 'Capital gains tax Korea 2026: home sale calculator',
    description: 'Capital gains tax in Korea 2026: enter purchase and sale prices, years owned and lived in, and homes held to apply the single-home exemption and get the tax.',
    h1: 'Capital gains tax in Korea 2026: how much when I sell my home?',
    intro: 'Capital gains tax in Korea depends on the price, the years you owned and lived in the home, and how many homes the household has. Enter them to see whether the sale is exempt and what is due.',
    resume: (h) => {
      const C = h.P.cgt; const X = h.P.exemple.valeurs; const r = h.M.cgt({ buy: X.buy, sell: X.sell, holdY: X.holdY, liveY: X.holdY, homes: 1 });
      return `Korean capital gains tax on a home is charged on the sale price less the purchase price and deductible costs. A household that sells its only home after owning it for ${C.exemptHoldYears} years pays nothing on a price up to ${h.man(C.exemptPrice)}; a home bought in a designated adjustment area must also have been lived in for ${C.exemptLiveYears} years. Above ${h.man(C.exemptPrice)}, only the matching share of the gain is taxed. A long-term holding deduction then applies: for a single home lived in for ${C.exemptLiveYears} years or more, ${p0(h, C.lt2.perYear)} per year owned plus ${p0(h, C.lt2.perYear)} per year lived in, up to ${p0(h, 2 * C.lt2.max)}; otherwise ${p0(h, C.lt1.perYear)} a year from year ${C.lt1.from}, up to ${p0(h, C.lt1.max)}. After a basic deduction of ${h.man(C.basicDeduction)}, rates run from ${p0(h, C.bareme[0].rate)} to ${p0(h, C.bareme[7].rate)}, and local income tax adds ${p0(h, C.localRate)} of the tax. A home bought for ${h.man(X.buy)}, lived in for ${X.holdY} years and sold for ${h.man(X.sell)} bears ${h.man(r.total)} in all.`;
    },
    faqs: (h) => {
      const C = h.P.cgt;
      return [
        { q: 'Is the whole gain taxed when an only home sells above the exemption price?', a: `No. Only the share of the gain matching the part of the price above ${h.man(C.exemptPrice)} is taxed. At a price of ${h.man(15e8)}, ${p0(h, (15e8 - C.exemptPrice) / 15e8)} of the gain is taxable, and the long-term holding deduction comes off that amount, so a home lived in for many years bears little tax compared with the gain.` },
        { q: 'Does the two-year residence condition apply to every home?', a: `The exemption requires ${C.exemptHoldYears} years of ownership; a home that was in a designated adjustment area when it was acquired must also have been lived in for ${C.exemptLiveYears} years during that time. A home that qualifies without residence still gets only the ordinary holding deduction of ${p0(h, C.lt1.perYear)} a year, not the higher single-home table.` },
        { q: 'Is the multi-home surcharge in force now?', a: `It adds ${p0(h, C.surcharge.two)} points to the rates (${p0(h, C.surcharge.three)} with three or more homes) and removes the long-term deduction when a household with several homes sells one in a designated adjustment area. Homes owned for two years or more were excluded for sales up to ${h.date(C.surcharge.suspendedUntil)}, including contracts signed by that date and completed within the set period.` },
        { q: 'Can a non-resident owner use the single-home exemption?', a: 'The single-home exemption is written for a household resident in Korea, and a seller who has left the country is generally outside it apart from narrow cases tied to emigration. The buyer may also have to withhold tax when the seller is a non-resident. This calculator assumes a resident seller; check your own status with the National Tax Service.' },
      ];
    },
    body: (h) => {
      const C = h.P.cgt; const X = h.P.exemple.valeurs;
      return `
<h2>Capital gains tax in Korea: the order of the calculation</h2>
<ol>
<li>Gain = sale price − purchase price − costs (acquisition tax, agent fees, capital improvements).</li>
<li>If the single-home conditions are met, the gain is exempt up to a price of ${h.man(C.exemptPrice)}; above it, the taxable gain is gain × (price − ${h.man(C.exemptPrice)}) ÷ price.</li>
<li>The long-term holding deduction comes off.</li>
<li>The basic deduction of ${h.man(C.basicDeduction)} a year comes off, and the rates apply.</li>
<li>Local income tax adds ${p0(h, C.localRate)} of the tax.</li>
</ol>
<h2>Long-term holding deduction: two tables</h2>
<p>It applies from ${C.lt1.from} years of ownership. In the ordinary case (table 1) it is ${p0(h, C.lt1.start)} at ${C.lt1.from} years and ${p0(h, C.lt1.perYear)} more each year, up to ${p0(h, C.lt1.max)} from ${C.lt1.maxYears} years. For a single home lived in for at least ${C.exemptLiveYears} years (table 2), ownership and residence are counted separately and added; residence of two to three years gives ${p0(h, C.lt2.liveTwo)}.</p>
${h.table(['Period', 'For ownership', 'For residence', 'Both'], table2(h), `Table 2 · ${h.src('so95')}`, ['l', 'r', 'r', 'r'])}
<h2>Tax by sale price</h2>
<p>A home bought for ${h.man(X.buy)} and owned for ${X.holdY} years: on the left an only home lived in throughout, on the right the same sale by an owner of two homes who never lived there, outside a designated area.</p>
${h.table(['Sale price', 'Only home: taxable gain', 'Only home: tax', 'Two homes: tax'], parPrix(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>Rates</h2>
<p>The eight basic income tax brackets apply, from ${p0(h, C.bareme[0].rate)} up to ${h.man(C.bareme[0].upTo!)} to ${p0(h, C.bareme[7].rate)} above ${h.man(C.bareme[6].upTo!)}. Short ownership brings a flat rate: ${p0(h, C.shortHome.under1)} for a home sold within a year and ${p0(h, C.shortHome.under2)} between one and two years, the higher of the flat-rate and bracket results being due.</p>
<h2>The multi-home surcharge and 9 May 2026</h2>
<p>When a household owning two homes sells one located in a designated adjustment area, ${p0(h, C.surcharge.two)} points are added to each bracket rate, ${p0(h, C.surcharge.three)} points with three or more homes, and no long-term deduction is given. Homes owned for at least two years were kept out of the surcharge for a time, but that exclusion covers sales up to ${h.date(C.surcharge.suspendedUntil)}, plus contracts signed with a deposit paid by that date and completed within the set period. If you are selling such a home now, set “designated adjustment area” to yes in the calculator. Whether an address is in a designated area must be checked in the Ministry of Land notice.</p>
<h2>Filing and payment</h2>
<p>A preliminary return and payment are due at the tax office within two months of the end of the month in which the balance was paid (or the registration filed, if earlier). An exempt sale above ${h.man(C.exemptPrice)} must still be declared. The buyer’s side is on the ${h.a('chwideukse', 'acquisition tax')} page.</p>
<h2>Selling in 2027: what the new Act changes</h2>
<p>The Act amending the Income Tax Act was promulgated on 22 December 2026 (<a href="https://www.law.go.kr/lsInfoP.do?lsiSeq=292829">Act No. 22151</a>). For homes sold on or after 1 January 2027:</p>
<ul>
<li>Multi-home surcharge: for homes in designated adjustment areas that a decree will define, the extra rate is 5 points for sales in 2027 (10 with three or more homes) and 10 points for sales in 2028 (15 with three or more). Otherwise ${p0(h, C.surcharge.two)} and ${p0(h, C.surcharge.three)} points still apply (art. 104).</li>
<li>The same homes sold between 10 May and 31 December 2026 also get the 5-point (or 10-point) rate when the return is filed on or after 1 January 2027 (addenda, art. 14).</li>
<li>An only home lived in for at least 10 years and sold for ₩3 billion or less gets a basic deduction of ₩25 million a year instead of ₩2.5 million (art. 103).</li>
</ul>
<p>The ₩1.2 billion exemption limit and the long-term holding deduction rates stay the same in 2027. The move to a deduction based on years lived in the home applies to sales from 1 January 2028. The decree defining which homes get the lower surcharge had not been promulgated on 24 December 2026, so this calculator applies the 2026 rules only.</p>`;
    },
  },
});
