import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const parPrix = (h: Helpers) => [3, 6, 7, 8, 9, 12, 15].map((eok) => { const a = h.M.acquisition({ price: eok * 1e8, homesAfter: 1 }); const b = h.M.acquisition({ price: eok * 1e8, homesAfter: 1, over85: true }); return [h.man(eok * 1e8), p0(h, a.rate, 2), h.man(a.tax), h.man(a.total), h.man(b.total)]; });

export default defineGuide({
  id: 'chwideukse', group: 'jip', order: 1, mini: 'chwideukse',
  related: ['yangdo-sodeukse', 'jaesanse', 'jeungyeose', 'jongbuse'],
  sources: ['js11', 'js13', 'js151', 'jt36', 'nt5'],
  ko: {
    slug: 'chwideukse', nav: '취득세 계산기', card: '집을 살 때 내는 취득세와 부가세',
    title: '취득세 계산기 2026: 주택 세율·중과·생애최초',
    description: '취득세 계산기 2026: 집값과 주택 수를 넣으면 1%~3% 세율, 다주택 중과 8%·12%, 생애최초 감면, 지방교육세와 농어촌특별세까지 한 번에 계산합니다.',
    h1: '취득세 계산기 2026: 집을 사면 세금이 얼마 나올까',
    intro: '취득세 계산기에 사는 가격과 이 집을 사면 몇 채가 되는지 넣어 보세요. 취득세에 함께 붙는 지방교육세와 농어촌특별세까지 더해 잔금 때 준비할 돈을 알려 드립니다.',
    resume: (h) => {
      const A = h.P.acq; const X = h.P.exemple.valeurs; const r = h.M.acquisition({ price: X.home, homesAfter: 1 });
      return `집을 사면 잔금을 치른 날부터 60일 안에 집이 있는 시·군·구에 취득세를 신고하고 냅니다. 매매로 사는 주택의 세율은 집값에 따라 달라집니다. ${h.man(A.lowUpTo)} 이하는 ${p0(h, A.low)}, ${h.man(A.highFrom)} 초과는 ${p0(h, A.high)}이고, 그 사이는 집값이 오를수록 세율이 ${p0(h, A.low)}에서 ${p0(h, A.high)}로 조금씩 올라갑니다. 세대가 가진 집이 늘어나면 중과됩니다. 조정대상지역에서 두 번째 집을 사거나 그 밖의 지역에서 세 번째 집을 사면 ${p0(h, A.heavy8)}, 조정대상지역 세 번째 집이나 그 밖의 지역 네 번째 집부터는 ${p0(h, A.heavy12)}입니다. 여기에 지방교육세가 붙고, 전용면적 ${A.ruralExemptM2}㎡를 넘는 집은 농어촌특별세도 냅니다. 생애 처음 집을 사는 사람은 ${h.man(A.first.maxPrice)} 이하 주택에 대해 취득세를 최대 ${h.man(A.first.relief)}까지 감면받습니다. 예를 들어 ${h.man(X.home)}짜리 아파트를 사서 1주택이 되면 취득세 ${h.man(r.tax)}, 지방교육세 ${h.man(r.edu)}으로 합계 ${h.man(r.total)}입니다.`;
    },
    faqs: (h) => {
      const A = h.P.acq;
      return [
        { q: '6억 원에서 9억 원 사이 집은 세율을 어떻게 계산하나요?', a: `집값(억 원)에 3분의 2를 곱하고 3을 뺀 숫자가 세율(%)이고, 퍼센트로는 소수점 둘째 자리까지 씁니다. ${h.man(7.5e8)}이면 ${p0(h, h.M.acquisition({ price: 7.5e8, homesAfter: 1 }).rate, 2)}, ${h.man(8e8)}이면 ${p0(h, h.M.acquisition({ price: 8e8, homesAfter: 1 }).rate, 2)}입니다. 구간 경계에서 세금이 갑자기 뛰지 않도록 만든 계산식입니다. 같은 구간 안에서도 집값에 따라 세율이 조금씩 달라지므로 계약 금액을 그대로 넣어 확인하는 편이 정확합니다.` },
        { q: '생애최초 감면은 누가 받나요?', a: `대한민국 국민으로서 본인과 배우자가 주택을 가진 적이 없는 사람이 직접 살 목적으로 ${h.man(A.first.maxPrice)} 이하 주택을 유상으로 살 때 받습니다. 취득세가 ${h.man(A.first.relief)} 이하면 전액 면제, 넘으면 ${h.man(A.first.relief)}을 뺍니다. ${h.date(A.first.until)}까지 취득하는 주택이 대상이며, 산 뒤 일정 기간 안에 입주하지 않거나 일찍 팔면 감면받은 세금을 다시 내야 합니다.` },
        { q: '부부 공동명의로 사면 취득세가 달라지나요?', a: '세율은 집 전체 가격을 기준으로 정하고, 각자 지분만큼 나눠 냅니다. 그래서 합계는 단독명의와 같습니다. 주택 수는 세대 기준으로 세므로 부부가 따로 한 채씩 가지고 있으면 그 세대는 2주택입니다. 공동명의는 취득세보다 나중의 종합부동산세와 양도소득세에서 차이가 납니다. 지분 비율은 등기할 때 정하며, 실제로 돈을 낸 비율과 다르면 그 차이가 증여로 보일 수 있습니다.' },
        { q: '조정대상지역인지는 어떻게 아나요?', a: '국토교통부가 공고로 지정합니다. 계약 전에 국토교통부 공고나 시·군·구청 세무과에서 사려는 집의 주소가 지정 지역에 들어가는지 확인하십시오. 지정 고시일 전에 매매계약을 맺고 계약금을 낸 사실이 서류로 확인되면 지정 전에 취득한 것으로 봅니다. 지정 지역은 바뀔 수 있으므로 계약일 기준으로 다시 확인하십시오.' },
      ];
    },
    body: (h) => {
      const A = h.P.acq;
      return `
<h2>취득세 계산기가 쓰는 주택 세율</h2>
${h.table(['집값', '취득세율', '취득세', '합계 (85㎡ 이하)', '합계 (85㎡ 초과)'], parPrix(h), `1주택이 되는 매매 · ${h.src('js11')}`, ['l', 'r', 'r', 'r', 'r'])}
<p>합계는 취득세에 지방교육세(취득세율의 절반으로 계산한 금액의 ${p0(h, A.eduShare)})와 농어촌특별세(전용 ${A.ruralExemptM2}㎡ 초과 주택만, 집값의 ${p0(h, A.refRate * A.ruralShare, 1)})를 더한 금액입니다.</p>
<h2>집이 여러 채면: 중과세율</h2>
${h.table(['이 집을 사면', '조정대상지역', '그 밖의 지역'], [
  ['1주택', '1~3%', '1~3%'],
  ['2주택', p0(h, A.heavy8), '1~3%'],
  ['3주택', p0(h, A.heavy12), p0(h, A.heavy8)],
  ['4주택 이상', p0(h, A.heavy12), p0(h, A.heavy12)],
], h.src('js13'), ['l', 'r', 'r'])}
<p>주택 수는 주민등록표에 함께 올라 있는 가족(배우자와 30세 미만 미혼 자녀는 따로 살아도 포함)을 한 세대로 보고 셉니다. 이사하려고 새 집을 먼저 사서 잠시 2주택이 되는 경우 등 예외가 있으니 해당하면 구청에 확인하십시오. 중과될 때 지방교육세는 집값의 ${p0(h, (A.heavyBase - A.refRate) * A.eduShare, 1)}이고, 농어촌특별세는 ${p0(h, A.heavy8)} 세율에서 ${p0(h, (A.heavy8 - A.heavyBase + A.refRate) * A.ruralShare, 1)}, ${p0(h, A.heavy12)} 세율에서 ${p0(h, (A.heavy12 - A.heavyBase + A.refRate) * A.ruralShare, 1)}입니다.</p>
<h2>생애최초 주택 감면</h2>
<p>처음 집을 사는 사람은 집값 ${h.man(A.first.maxPrice)} 이하일 때 취득세에서 최대 ${h.man(A.first.relief)}을 뺍니다. 소형 주택이나 인구감소지역의 주택은 한도가 ${h.man(A.first.reliefSmall)}인 경우가 있는데, 이 계산기는 ${h.man(A.first.relief)} 한도만 계산합니다. 감면받은 세액에 붙는 부가세는 고지서 기준으로 확인하십시오.</p>
<h2>상속이나 증여로 받을 때</h2>
<p>사는 것이 아니라 물려받거나 증여받을 때는 세율이 다릅니다. 상속은 ${h.pct(A.inherit, 1)}, 증여는 ${h.pct(A.gift, 1)}이며 과세표준도 시가인정액 기준으로 봅니다. 증여로 받는 돈의 세금은 ${h.a('jeungyeose', '증여세 계산기')}에서 따로 계산합니다.</p>
<h2>언제, 어디에 내나요</h2>
<p>잔금일(또는 등기일 가운데 빠른 날)부터 60일 안에 위택스나 구청 세무과에 신고하고 냅니다. 보통은 등기 접수 전에 납부하고 영수증을 등기 서류에 붙입니다. 살면서 해마다 내는 세금은 ${h.a('jaesanse', '재산세')}, 나중에 팔 때는 ${h.a('yangdo-sodeukse', '양도소득세')}입니다. 세율과 감면은 ${h.date(h.P.retrieved_at)}에 확인한 시행 중인 지방세법(${h.date(h.P.sources.js11.published!)} 시행)과 지방세특례제한법 기준입니다.</p>`;
    },
  },
  en: {
    slug: 'acquisition-tax', nav: 'Acquisition tax calculator', card: 'Acquisition tax and surtaxes when buying a home',
    title: 'Acquisition tax Korea 2026: home purchase calculator',
    description: 'Acquisition tax in Korea 2026: enter the price and how many homes you will own to get the 1% to 3% rate, the 8% or 12% surcharge, first-home relief, surtaxes.',
    h1: 'Acquisition tax in Korea 2026: how much when I buy a home?',
    intro: 'Acquisition tax in Korea depends on the price and on how many homes the household will own after the purchase. Enter both to see the tax and the two surtaxes to budget for the closing day.',
    resume: (h) => {
      const A = h.P.acq; const X = h.P.exemple.valeurs; const r = h.M.acquisition({ price: X.home, homesAfter: 1 });
      return `A buyer of a home in Korea files and pays acquisition tax with the city or district where the home stands, within 60 days of paying the balance. The rate depends on the price: ${p0(h, A.low)} up to ${h.man(A.lowUpTo)}, ${p0(h, A.high)} above ${h.man(A.highFrom)}, and a rate sliding from ${p0(h, A.low)} to ${p0(h, A.high)} in between. A household that adds homes pays more: ${p0(h, A.heavy8)} for a second home in a designated adjustment area or a third home elsewhere, and ${p0(h, A.heavy12)} from the third home in a designated area or the fourth elsewhere. Local education tax is added, and homes over ${A.ruralExemptM2} m² also bear the special rural development tax. A first-time buyer gets up to ${h.man(A.first.relief)} off the acquisition tax on a home priced up to ${h.man(A.first.maxPrice)}. A ${h.man(X.home)} flat that becomes the household’s only home costs ${h.man(r.tax)} in acquisition tax and ${h.man(r.edu)} in education tax, ${h.man(r.total)} in all.`;
    },
    faqs: (h) => {
      const A = h.P.acq;
      return [
        { q: 'How is the rate worked out between the two price limits?', a: `Multiply the price in hundreds of millions of won by two thirds and subtract three: the result is the rate in percent, rounded to four decimals. A price of ${h.man(7.5e8)} gives ${p0(h, h.M.acquisition({ price: 7.5e8, homesAfter: 1 }).rate, 2)} and ${h.man(8e8)} gives ${p0(h, h.M.acquisition({ price: 8e8, homesAfter: 1 }).rate, 2)}. The formula avoids a jump in tax at each limit.` },
        { q: 'Who qualifies for first-home relief?', a: `A buyer who, like his or her spouse, has never owned a home, purchasing one priced up to ${h.man(A.first.maxPrice)}. Acquisition tax up to ${h.man(A.first.relief)} is waived; above that, ${h.man(A.first.relief)} is taken off. It covers homes acquired until ${h.date(A.first.until)}, and the relief is clawed back if the buyer does not move in within the set period or sells early.` },
        { q: 'Can a foreigner buying in Korea pay the standard rate?', a: 'The rates depend on how many homes the household owns in Korea, not on nationality: a household is read from the resident register or, for a foreign resident, from the foreigner registration record, with the spouse always included. First-home relief is different: the statute limits it to buyers who are Korean nationals, a foreign spouse being counted when checking that neither spouse has owned a home.' },
        { q: 'How do I know whether the address is in a designated adjustment area?', a: 'Designated areas are set by notice of the Ministry of Land, Infrastructure and Transport. Check the notice, or ask the tax division of the district office, before signing. A purchase contract signed with a deposit paid before the designation date is treated as an acquisition made before the designation.' },
      ];
    },
    body: (h) => {
      const A = h.P.acq;
      return `
<h2>Acquisition tax in Korea: the rates for a home</h2>
${h.table(['Price', 'Rate', 'Acquisition tax', 'Total (85 m² or less)', 'Total (over 85 m²)'], parPrix(h), `Purchase of an only home · ${h.src('js11')}`, ['l', 'r', 'r', 'r', 'r'])}
<p>The totals add local education tax (${p0(h, A.eduShare)} of the tax computed at half the rate) and, for homes over ${A.ruralExemptM2} m² only, the special rural development tax (${p0(h, A.refRate * A.ruralShare, 1)} of the price).</p>
<h2>Several homes: the surcharged rates</h2>
${h.table(['After this purchase', 'Designated area', 'Elsewhere'], [
  ['One home', '1–3%', '1–3%'],
  ['Two homes', p0(h, A.heavy8), '1–3%'],
  ['Three homes', p0(h, A.heavy12), p0(h, A.heavy8)],
  ['Four or more', p0(h, A.heavy12), p0(h, A.heavy12)],
], h.src('js13'), ['l', 'r', 'r'])}
<p>Homes are counted per household: the family on one resident register, with a spouse and unmarried children under 30 included even if they live apart. Exceptions exist, for instance when a new home is bought before the old one is sold; check with the district office if one applies. At the surcharged rates, education tax is ${p0(h, (A.heavyBase - A.refRate) * A.eduShare, 1)} of the price and the rural tax ${p0(h, (A.heavy8 - A.heavyBase + A.refRate) * A.ruralShare, 1)} at the ${p0(h, A.heavy8)} rate or ${p0(h, (A.heavy12 - A.heavyBase + A.refRate) * A.ruralShare, 1)} at the ${p0(h, A.heavy12)} rate.</p>
<h2>First-home relief</h2>
<p>A first-time buyer takes up to ${h.man(A.first.relief)} off the acquisition tax on a home priced up to ${h.man(A.first.maxPrice)}. For small homes or homes in depopulating areas the ceiling can be ${h.man(A.first.reliefSmall)}; this calculator applies the ${h.man(A.first.relief)} ceiling only. Surtaxes on the relieved amount should be read from the bill.</p>
<h2>Inherited or gifted homes</h2>
<p>A home acquired by inheritance bears ${h.pct(A.inherit, 1)} and one received as a gift ${h.pct(A.gift, 1)}, on a base tied to market value. The tax on the gift itself is computed with the ${h.a('jeungyeose', 'gift tax calculator')}.</p>
<h2>When and where to pay</h2>
<p>File and pay through Wetax or at the district tax division within 60 days of the balance payment (or of registration, if earlier); in practice the tax is paid before the registration is filed. The yearly tax on the home is ${h.a('jaesanse', 'property tax')}, and a later sale bears ${h.a('yangdo-sodeukse', 'capital gains tax')}. Rates and relief follow the Local Tax Act in force since ${h.date(h.P.sources.js11.published!)} and the Restriction of Special Local Taxation Act, as read on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
