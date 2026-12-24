import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const parPrix = (h: Helpers) => [12, 15, 20, 25, 30, 50].map((eok) => { const a = h.M.jongbuse({ gongsi: eok * 1e8, one: true, homes: 1 }); const b = h.M.jongbuse({ gongsi: eok * 1e8, one: true, homes: 1, age: 70, holdY: 15 }); const c = h.M.jongbuse({ gongsi: eok * 1e8, one: false, homes: 2 }); return [h.man(eok * 1e8), h.man(a.total), h.man(b.total), h.man(c.total)]; });
const taux = (h: Helpers) => { let prev = 0; return h.P.jb.bareme2.map((x, i) => { const r = [x.upTo === null ? (h.lang === 'ko' ? `${h.man(prev)} 초과` : `Over ${h.man(prev)}`) : (h.lang === 'ko' ? `${h.man(x.upTo)} 이하` : `Up to ${h.man(x.upTo)}`), p0(h, x.rate, 1), p0(h, h.P.jb.bareme3[i].rate, 1)]; prev = x.upTo ?? prev; return r; }); };

export default defineGuide({
  id: 'jongbuse', group: 'jip', order: 4, mini: 'jongbuse',
  related: ['jaesanse', 'yangdo-sodeukse', 'chwideukse'],
  sources: ['jb8', 'jb9', 'jbr2', 'jb16', 'nt5'],
  ko: {
    slug: 'jongbuse', nav: '종합부동산세 계산기', card: '공시가격 합계로 보는 12월 종부세',
    title: '종합부동산세 계산기 2026: 공제 12억·세액공제',
    description: '종합부동산세 계산기 2026: 주택 공시가격 합계를 넣으면 1세대 1주택 12억 원 공제, 공정시장가액비율 60%, 고령자·장기보유 세액공제를 반영해 12월 세액을 계산합니다.',
    h1: '종합부동산세 계산기 2026: 12월 고지서는 얼마일까',
    intro: '종합부동산세 계산기에 내 명의 주택의 공시가격 합계를 넣어 보세요. 공제금액을 넘는지, 넘는다면 12월에 농어촌특별세까지 얼마를 내는지 보여 드립니다.',
    resume: (h) => {
      const B = h.P.jb; const X = h.P.exemple.valeurs; const r = h.M.jongbuse({ gongsi: X.jbGongsi, one: true, homes: 1, age: 65, holdY: X.holdY });
      return `종합부동산세는 6월 1일에 가진 주택의 공시가격을 사람별로 합쳐, 공제금액을 넘는 부분에 매기는 국세입니다. 공제금액은 1세대 1주택자 ${h.man(B.dedOne)}, 그 밖의 사람은 ${h.man(B.dedOther)}입니다. 넘는 금액에 공정시장가액비율 ${p0(h, B.ratio)}를 곱한 것이 과세표준이고, 세율은 2주택 이하 ${p0(h, B.bareme2[0].rate, 1)}~${p0(h, B.bareme2[6].rate, 1)}, 3주택 이상 ${p0(h, B.bareme3[0].rate, 1)}~${p0(h, B.bareme3[6].rate, 1)}입니다. 같은 과세표준에 이미 낸 재산세는 빼 줍니다. 1세대 1주택자는 나이(${B.age[0].from}세부터 ${p0(h, B.age[0].rate)}~${p0(h, B.age[2].rate)})와 보유 기간(${B.hold[0].from}년부터 ${p0(h, B.hold[0].rate)}~${p0(h, B.hold[2].rate)})에 따른 세액공제를 합쳐 최대 ${p0(h, B.creditMax)}까지 받습니다. 여기에 세액의 ${p0(h, B.rural)}인 농어촌특별세가 붙고, 12월 1일부터 15일 사이에 냅니다. 예를 들어 공시가격 ${h.man(X.jbGongsi)}인 집 한 채를 ${X.holdY}년 보유한 65세 1세대 1주택자는 과세표준 ${h.man(r.base)}, 낼 금액은 ${h.man(r.total)}입니다.`;
    },
    faqs: (h) => {
      const B = h.P.jb;
      return [
        { q: '공시가격이 12억 원 이하면 종합부동산세가 없나요?', a: `1세대 1주택자라면 공시가격 ${h.man(B.dedOne)}까지는 과세표준이 0이어서 세금이 없습니다. 1세대 1주택자가 아니면 공제금액이 ${h.man(B.dedOther)}이므로 공시가격 합계가 그 금액을 넘는 순간부터 과세됩니다. 공시가격은 시세보다 낮게 정해지므로 시세가 아니라 부동산공시가격알리미의 금액으로 확인해야 합니다.` },
        { q: '부부 공동명의 1주택은 어떻게 계산하나요?', a: `종합부동산세는 사람별로 계산하므로 부부가 절반씩 가진 집은 각자 공시가격의 절반에서 ${h.man(B.dedOther)}씩 뺍니다. 합치면 ${h.man(2 * B.dedOther)}까지 세금이 없는 셈입니다. 대신 고령자·장기보유 세액공제는 없습니다. 부부 공동명의 1주택자는 9월 16일부터 30일 사이에 세무서에 신청하면 1세대 1주택자 방식(${h.man(B.dedOne)} 공제와 세액공제)으로 계산받을 수 있어 유리한 쪽을 고릅니다.` },
        { q: '상속받은 집 때문에 2주택이 되면 불리해지나요?', a: '상속으로 취득한 주택은 일정한 경우 주택 수를 셀 때 빼 줍니다. 과세기준일 현재 상속개시일부터 5년이 지나지 않은 주택, 지분율이 40% 이하인 주택, 지분에 해당하는 공시가격이 수도권 6억 원(그 밖의 지역 3억 원) 이하인 주택이 그렇습니다. 다만 공시가격은 과세표준에 합산됩니다.' },
        { q: '세금이 많으면 나눠 낼 수 있나요?', a: `납부할 세액이 ${h.man(B.instalOver)}을 넘으면 일부를 납부기한이 지난 날부터 ${B.instalMonths}개월 안에 나눠 낼 수 있습니다. 납부기간(12월 1~15일) 안에 세무서나 홈택스에서 분납을 신청합니다. 일정 요건을 갖춘 고령자나 장기보유자는 집을 팔거나 상속할 때까지 납부를 미루는 제도도 있으니 세무서에 문의하십시오.` },
      ];
    },
    body: (h) => {
      const B = h.P.jb;
      return `
<h2>종합부동산세 계산기 결과: 공시가격별 세액</h2>
<p>농어촌특별세를 포함한 금액입니다. 재산세 중복분 공제는 집 한 채로 보고 어림했습니다.</p>
${h.table(['공시가격 합계', '1세대 1주택', '1세대 1주택 (70세, 15년 보유)', '2주택 (1세대 1주택 아님)'], parPrix(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>세율표</h2>
${h.table(['과세표준', '2주택 이하', '3주택 이상'], taux(h), h.src('jb9'), ['l', 'r', 'r'])}
<p>과세표준은 (공시가격 합계 − 공제금액) × ${p0(h, B.ratio)}입니다. 3주택 이상의 높은 세율은 과세표준 ${h.man(B.bareme2[2].upTo!)} 초과 구간부터 달라집니다.</p>
<h2>1세대 1주택자의 세액공제</h2>
${h.table(['조건', '공제율'], [
  ...B.age.map((a, i) => [`${a.from}세 이상${i < B.age.length - 1 ? ` ${B.age[i + 1].from}세 미만` : ''}`, p0(h, a.rate)]),
  ...B.hold.map((a, i) => [`${a.from}년 이상${i < B.hold.length - 1 ? ` ${B.hold[i + 1].from}년 미만` : ''} 보유`, p0(h, a.rate)]),
], `두 공제를 더해 최대 ${p0(h, B.creditMax)}`, ['l', 'r'])}
<p>70세이면서 15년 넘게 보유했다면 ${p0(h, B.age[2].rate)}와 ${p0(h, B.hold[2].rate)}를 더해 ${p0(h, B.age[2].rate + B.hold[2].rate)}이지만 한도 때문에 ${p0(h, B.creditMax)}만 빼 줍니다.</p>
<h2>재산세와 겹치는 부분</h2>
<p>같은 집에 ${h.a('jaesanse', '재산세')}와 종합부동산세를 이중으로 매기지 않도록, 종합부동산세 과세표준에 해당하는 재산세를 빼 줍니다. 정확한 금액은 집마다 부과된 재산세로 계산하므로 고지서에서만 알 수 있습니다. 계산기는 공시가격 합계를 한 채의 집처럼 보고 어림하며, 여러 채를 가졌거나 과세표준 상한이 적용된 경우 실제와 차이가 납니다. 전년도보다 재산세와 종합부동산세 합계가 ${p0(h, B.capRatio)}를 넘게 늘지 않도록 하는 세부담 상한도 계산에 없습니다.</p>
<h2>언제, 어떻게 내나요</h2>
<p>세무서가 계산해 11월 말에 고지서를 보내고 12월 1일부터 15일까지 냅니다. 고지 내용이 사실과 다르면 같은 기간에 직접 신고할 수도 있습니다. 세액이 ${h.man(B.instalOver)}을 넘으면 분납할 수 있습니다.</p>
<h2>2027년분부터 바뀌는 종합부동산세</h2>
<p>종합부동산세법 개정 법률이 2026년 12월 22일 공포되었습니다(<a href="https://www.law.go.kr/lsInfoP.do?lsiSeq=292835">법률 제22153호</a>). 2027년 1월 1일부터 시행하고, 2027년 6월 1일에 납세의무가 성립해 12월에 내는 세금부터 적용합니다. 2026년 12월분은 위의 종전 규정 그대로입니다.</p>
${h.table(['항목', '2026년분', '2027년분'], [
  ['1세대 1주택자 공제금액 (그 집에 거주)', '12억 원', '14억 원'],
  ['1세대 1주택자 공제금액 (거주하지 않음)', '12억 원', '12억 원'],
  ['부부 공동명의 1주택 (각자)', '9억 원', '거주 9억 원, 거주하지 않으면 6억 원'],
  ['그 밖의 개인 공제금액', '9억 원', '4억 원 + 5억 원 × (거주주택가액 ÷ 주택가액 합계)'],
  ['공정시장가액비율', '60%', '70~100% 범위에서 시행령으로 정함'],
  ['세액공제 금액 한도 (1세대 1주택)', '없음 (공제율 80%)', '800만 원 (2028년분부터 600만 원)'],
], '종합부동산세법 제8조·제9조 (2026년 12월 24일 확인)', ['l', 'r', 'r'])}
<p>2주택 이하의 세율은 과세표준 6억 원 이하 구간은 그대로이고, 6억 원 초과 12억 원 이하 1.3%, 25억 원 이하 1.5%, 50억 원 이하 2.0%, 94억 원 이하 2.7%, 94억 원 초과 3.5%가 됩니다. 3주택 이상은 6억 원 초과 12억 원 이하 구간만 1.3%로 오르고 나머지는 같습니다. 2028년분부터는 주택 수와 관계없이 3주택 이상의 세율표를 씁니다.</p>
<p>장기 공제는 보유가 아니라 거주 기간을 기준으로 바뀝니다. 5년 이상 거주 20%, 10년 이상 40%, 15년 이상 50%입니다. 2027년분에 한해 보유 기간 공제(5년 이상 10%, 10년 이상 20%, 15년 이상 25%)와 비교해 큰 쪽을 받습니다. 거주·보유 기간 공제를 받으려면 9월 16일부터 30일 사이에 세무서에 신청해야 합니다.</p>
<p>2027년분 공정시장가액비율을 정하는 시행령은 2026년 12월 24일 현재 공포되지 않았습니다. 그 비율이 없으면 세액을 확정할 수 없으므로 이 계산기는 2026년분만 계산하고, 시행령이 공포되면 2027년분을 더하겠습니다.</p>`;
    },
  },
  en: {
    slug: 'holding-tax', nav: 'Holding tax calculator', card: 'December holding tax from total official prices',
    title: 'Comprehensive real estate tax Korea 2026: calculator',
    description: 'Comprehensive real estate tax in Korea 2026: enter the official prices of your homes to apply the allowance, the 60% ratio and the age and holding credits.',
    h1: 'Comprehensive real estate tax in Korea 2026: what is due in December?',
    intro: 'Comprehensive real estate tax, often called holding tax, is billed in December on homes above an allowance. Enter the total official price of the homes in your name to see whether you pay and how much.',
    resume: (h) => {
      const B = h.P.jb; const X = h.P.exemple.valeurs; const r = h.M.jongbuse({ gongsi: X.jbGongsi, one: true, homes: 1, age: 65, holdY: X.holdY });
      return `Korea’s comprehensive real estate holding tax is a national tax on the official prices of the homes a person owns on 1 June, added together, above an allowance of ${h.man(B.dedOne)} for a one-household, one-home owner and ${h.man(B.dedOther)} for anyone else. The excess is multiplied by a fair market value ratio of ${p0(h, B.ratio)} to give the tax base. Rates run from ${p0(h, B.bareme2[0].rate, 1)} to ${p0(h, B.bareme2[6].rate, 1)} with up to two homes and from ${p0(h, B.bareme3[0].rate, 1)} to ${p0(h, B.bareme3[6].rate, 1)} with three or more. Property tax already charged on the same base is taken off. A single-home owner then deducts credits for age (${p0(h, B.age[0].rate)} to ${p0(h, B.age[2].rate)} from age ${B.age[0].from}) and for years of ownership (${p0(h, B.hold[0].rate)} to ${p0(h, B.hold[2].rate)} from ${B.hold[0].from} years), up to ${p0(h, B.creditMax)} together. A rural development surtax of ${p0(h, B.rural)} is added, and payment falls between 1 and 15 December. A 65-year-old who has owned an only home with an official price of ${h.man(X.jbGongsi)} for ${X.holdY} years has a base of ${h.man(r.base)} and pays ${h.man(r.total)}.`;
    },
    faqs: (h) => {
      const B = h.P.jb;
      return [
        { q: 'Is there no holding tax below the allowance?', a: `For a one-household, one-home owner the base is zero up to an official price of ${h.man(B.dedOne)}, so nothing is due. For anyone else the allowance is ${h.man(B.dedOther)} and tax starts as soon as the total exceeds it. Official prices are set below market prices, so check the figure on the official price portal rather than the market value.` },
        { q: 'How is a home owned jointly by a married couple taxed?', a: `The tax is computed per person, so each spouse deducts ${h.man(B.dedOther)} from half the official price: ${h.man(2 * B.dedOther)} is free of tax between them, but without the age and holding credits. A couple owning one home jointly may apply to the tax office between 16 and 30 September to be taxed like a single-home owner, with the ${h.man(B.dedOne)} allowance and the credits, and can pick the cheaper method.` },
        { q: 'Does an inherited home make me a multi-home owner?', a: 'An inherited home is left out of the count of homes in three cases: fewer than five years since the death on the assessment date, a share of 40% or less, or a share worth ₩600 million or less in official price in the capital area (₩300 million elsewhere). Its official price is still added to the tax base.' },
        { q: 'Can a large bill be paid in instalments?', a: `When the tax payable exceeds ${h.man(B.instalOver)}, part of it can be paid within ${B.instalMonths} months after the due date; apply at the tax office or on Hometax during the payment window of 1 to 15 December. Elderly or long-term owners meeting set conditions can also ask to defer payment until the home is sold or inherited.` },
      ];
    },
    body: (h) => {
      const B = h.P.jb;
      return `
<h2>Comprehensive real estate tax in Korea by official price</h2>
<p>Rural development surtax included. The property tax offset is approximated as if there were a single home.</p>
${h.table(['Total official price', 'Only home', 'Only home (aged 70, owned 15 years)', 'Two homes (not single-home)'], parPrix(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>The rates</h2>
${h.table(['Tax base', 'Up to two homes', 'Three or more'], taux(h), h.src('jb9'), ['l', 'r', 'r'])}
<p>The base is (total official price − allowance) × ${p0(h, B.ratio)}. The higher rates for three or more homes differ only above a base of ${h.man(B.bareme2[2].upTo!)}.</p>
<h2>Credits for a single-home owner</h2>
${h.table(['Condition', 'Credit'], [
  ...B.age.map((a, i) => [`Aged ${a.from}${i < B.age.length - 1 ? ` to ${B.age[i + 1].from - 1}` : ' or over'}`, p0(h, a.rate)]),
  ...B.hold.map((a, i) => [`Owned ${a.from}${i < B.hold.length - 1 ? ` to ${B.hold[i + 1].from - 1}` : ' or more'} years`, p0(h, a.rate)]),
], `Added together, up to ${p0(h, B.creditMax)}`, ['l', 'r'])}
<p>At 70 with more than 15 years of ownership, ${p0(h, B.age[2].rate)} and ${p0(h, B.hold[2].rate)} add up to ${p0(h, B.age[2].rate + B.hold[2].rate)}, but the ceiling limits the credit to ${p0(h, B.creditMax)}.</p>
<h2>The overlap with property tax</h2>
<p>So that one home is not taxed twice, the ${h.a('jaesanse', 'property tax')} charged on the holding tax base is taken off. The exact figure is computed from the property tax billed on each home and appears only on the bill. The calculator treats the total as one home, so results differ when several homes are owned or when the cap on the property tax base applied. The cap that keeps property tax plus holding tax within ${p0(h, B.capRatio)} of the previous year’s total is not computed either.</p>
<h2>When and how to pay</h2>
<p>The tax office computes the tax, sends the bill in late November, and payment runs from 1 to 15 December. An owner who disagrees with the bill can file a return in the same window. Above ${h.man(B.instalOver)}, instalments are possible.</p>
<h2>What changes for the 2027 holding tax</h2>
<p>The Act amending the holding tax was promulgated on 22 December 2026 (<a href="https://www.law.go.kr/lsInfoP.do?lsiSeq=292835">Act No. 22153</a>). It takes effect on 1 January 2027 and applies to tax arising on 1 June 2027 and paid that December. The December 2026 bill follows the earlier rules shown above.</p>
${h.table(['Item', '2026 tax', '2027 tax'], [
  ['Allowance, only home, owner lives in it', '₩1.2 billion', '₩1.4 billion'],
  ['Allowance, only home, owner lives elsewhere', '₩1.2 billion', '₩1.2 billion'],
  ['Allowance, only home owned by a couple (each)', '₩900 million', '₩900 million if lived in, ₩600 million if not'],
  ['Allowance, other individuals', '₩900 million', '₩400 million + ₩500 million × (value of the home lived in ÷ total value)'],
  ['Fair market value ratio', '60%', 'Set by decree between 70% and 100%'],
  ['Cap on the single-home credits', 'None (80% rate limit)', '₩8 million (₩6 million from 2028)'],
], 'Holding Tax Act arts. 8 and 9 (read on 24 December 2026)', ['l', 'r', 'r'])}
<p>With up to two homes, the rates on a base of up to ₩600 million stay the same. Above that they become 1.3% up to ₩1.2 billion, 1.5% up to ₩2.5 billion, 2.0% up to ₩5 billion, 2.7% up to ₩9.4 billion and 3.5% beyond. With three or more homes, only the band from ₩600 million to ₩1.2 billion changes, to 1.3%. From the 2028 tax, everyone uses the table for three or more homes.</p>
<p>The long-term credit moves from years owned to years lived in the home: 20% from 5 years, 40% from 10 and 50% from 15. For the 2027 tax only, the owner receives the larger of that credit and one based on ownership (10% from 5 years, 20% from 10, 25% from 15). Either credit must be claimed at the tax office between 16 and 30 September.</p>
<p>The decree setting the 2027 fair market value ratio had not been promulgated on 24 December 2026. Without it the tax cannot be worked out, so this calculator covers the 2026 tax only; 2027 will be added once the decree is out.</p>`;
    },
  },
});
