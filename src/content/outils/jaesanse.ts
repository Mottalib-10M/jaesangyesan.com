import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const parPrix = (h: Helpers) => [1, 3, 5, 6, 9, 12, 15].map((eok) => { const a = h.M.jaesanse(eok * 1e8, true); const b = h.M.jaesanse(eok * 1e8, false); return [h.man(eok * 1e8), `${p0(h, a.ratio)}${a.special ? '' : ' *'}`, h.man(a.total), h.man(b.total)]; });
const taux = (h: Helpers, t: Array<{ upTo: number | null; rate: number }>) => { let prev = 0; return t.map((x) => { const r = [x.upTo === null ? (h.lang === 'ko' ? `${h.man(prev)} 초과` : `Over ${h.man(prev)}`) : (h.lang === 'ko' ? `${h.man(x.upTo)} 이하` : `Up to ${h.man(x.upTo)}`), p0(h, x.rate, 2)]; prev = x.upTo ?? prev; return r; }); };

export default defineGuide({
  id: 'jaesanse', group: 'jip', order: 2, mini: 'jaesanse',
  related: ['jongbuse', 'chwideukse', 'yangdo-sodeukse'],
  sources: ['js110', 'jsr109', 'js111b', 'js114', 'js151'],
  ko: {
    slug: 'jaesanse', nav: '재산세 계산기', card: '공시가격으로 보는 7월·9월 재산세',
    title: '재산세 계산기 2026: 주택 공시가격별 7월·9월 세액',
    description: '재산세 계산기 2026: 주택 공시가격을 넣으면 공정시장가액비율, 1세대 1주택 특례세율, 도시지역분과 지방교육세를 더해 7월과 9월에 낼 금액을 계산합니다.',
    h1: '재산세 계산기 2026: 7월과 9월에 얼마가 나올까',
    intro: '재산세 계산기에 주택 공시가격만 넣으면 됩니다. 1세대 1주택 여부에 따라 달라지는 세율을 적용해 7월과 9월 고지서에 찍힐 금액을 어림해 드립니다.',
    resume: (h) => {
      const S = h.P.js; const X = h.P.exemple.valeurs; const r = h.M.jaesanse(X.gongsi, true);
      return `주택 재산세는 매년 6월 1일에 집을 가진 사람에게 부과됩니다. 과세표준은 공시가격에 공정시장가액비율을 곱한 금액입니다. 비율은 ${p0(h, S.ratio)}이지만, ${S.ratioOneYear}년에 1세대 1주택으로 인정되는 집은 공시가격 ${h.man(S.ratioOne[0].upTo!)} 이하 ${p0(h, S.ratioOne[0].rate)}, ${h.man(S.ratioOne[1].upTo!)} 이하 ${p0(h, S.ratioOne[1].rate)}, 그보다 높으면 ${p0(h, S.ratioOne[2].rate)}입니다. 세율은 과세표준에 따라 ${p0(h, S.bareme[0].rate, 2)}~${p0(h, S.bareme[3].rate, 2)}이고, 공시가격 ${h.man(S.oneMaxGongsi)} 이하인 1세대 1주택은 ${p0(h, S.baremeOne[0].rate, 2)}~${p0(h, S.baremeOne[3].rate, 2)}의 특례세율을 씁니다. 여기에 도시지역분(과세표준의 ${p0(h, S.city, 2)})과 지방교육세(재산세의 ${p0(h, S.edu)})가 붙습니다. 절반은 7월 16~31일에, 나머지 절반은 9월 16~30일에 냅니다. 예를 들어 공시가격 ${h.man(X.gongsi)}인 1세대 1주택은 과세표준 ${h.man(r.base)}, 재산세 ${h.man(r.tax)}, 모두 더해 한 해 ${h.man(r.total)}입니다. 특례세율은 ${h.date(S.oneUntil)}까지 성립한 납세의무에만 적용됩니다.`;
    },
    faqs: (h) => {
      const S = h.P.js;
      return [
        { q: '6월 2일에 집을 사면 그해 재산세는 누가 내나요?', a: '과세기준일인 6월 1일에 집을 가지고 있던 사람이 그해 재산세 전부를 냅니다. 6월 2일에 잔금을 치르고 소유권을 넘겨받았다면 그해 7월분과 9월분은 모두 판 사람 몫입니다. 반대로 6월 1일이나 그 전에 잔금을 치르면 산 사람이 냅니다. 그래서 잔금일을 6월 1일 전후로 조정하는 일이 흔합니다.' },
        { q: '1세대 1주택 특례세율은 따로 신청하나요?', a: `대부분은 주민등록과 재산 자료로 구청이 알아서 적용합니다. 고지서의 세율이 표준세율로 나왔다면 구청 세무과에 1세대 1주택 확인을 요청하십시오. 특례세율은 공시가격 ${h.man(S.oneMaxGongsi)} 이하 주택에만 적용되고, 낮아진 공정시장가액비율은 ${h.man(S.oneMaxGongsi)}을 넘는 1세대 1주택에도 적용됩니다. 같은 세대의 다른 가족이 집을 가지고 있으면 대상이 아닙니다.` },
        { q: '재산세가 20만 원 이하면 한 번에 내나요?', a: `해당 연도에 부과할 재산세액이 ${h.man(S.singleBillUpTo)} 이하이면 지방자치단체 조례에 따라 7월에 한꺼번에 고지할 수 있습니다. 그보다 많으면 7월과 9월에 절반씩 나옵니다. 계산기도 이 기준으로 나눕니다. 실제로 한꺼번에 내는지는 사는 곳의 조례에 달려 있습니다. 한꺼번에 낸다고 금액이 달라지지는 않고 납부 시기만 앞당겨집니다.` },
        { q: '고지서 금액이 계산 결과와 다른 이유는 무엇인가요?', a: `세 가지가 빠져 있기 때문입니다. 소방 재원인 지역자원시설세가 따로 붙고, 과세표준이 전년보다 일정 비율(${p0(h, S.baseCap)} 안팎) 넘게 오르지 못하게 하는 과세표준 상한과 세부담 상한이 적용되며, 지방자치단체가 조례로 세율을 조정했을 수 있습니다. 공시가격이 크게 오른 해에는 고지서가 계산보다 적게 나옵니다.` },
      ];
    },
    body: (h) => {
      const S = h.P.js;
      return `
<h2>재산세 계산기 결과: 공시가격별 한 해 세액</h2>
<p>재산세 본세, 도시지역분, 지방교육세를 더한 금액입니다. 지역자원시설세는 넣지 않았습니다.</p>
${h.table(['공시가격', '1주택 공정시장가액비율', '1세대 1주택', '그 밖의 주택'], parPrix(h), `* ${h.man(S.oneMaxGongsi)} 초과는 표준세율 적용`, ['l', 'r', 'r', 'r'])}
<h2>세율표</h2>
<p>왼쪽은 표준세율, 오른쪽은 공시가격 ${h.man(S.oneMaxGongsi)} 이하 1세대 1주택의 특례세율입니다. 구간은 과세표준(공시가격 × 공정시장가액비율) 기준입니다.</p>
${h.table(['과세표준', '표준세율'], taux(h, S.bareme), h.src('js110'), ['l', 'r'])}
${h.table(['과세표준', '1세대 1주택 특례세율'], taux(h, S.baremeOne), h.src('js111b'), ['l', 'r'])}
<h2>공정시장가액비율이란</h2>
<p>공시가격 전부에 세금을 매기지 않고 일정 비율만 과세표준으로 삼는 장치입니다. 주택은 ${p0(h, S.ratio)}이고, 1세대 1주택은 시행령이 해마다 낮은 비율을 정해 왔습니다. ${S.ratioOneYear}년분은 ${p0(h, S.ratioOne[0].rate)}·${p0(h, S.ratioOne[1].rate)}·${p0(h, S.ratioOne[2].rate)}이며, 이 조문은 ${S.ratioOneYear}년에 납세의무가 성립하는 재산세에 한해 적용한다고 적혀 있습니다. 2027년분 비율은 아직 정해지지 않았습니다.</p>
<h2>2026년 12월 28일에 끝나는 특례세율</h2>
<p>1세대 1주택 특례세율은 법 부칙에 유효기간이 있어 ${h.date(S.oneUntil)}까지 성립한 납세의무에만 적용됩니다. 재산세 납세의무는 6월 1일에 성립하므로 2026년분까지는 적용되지만, 국회가 기간을 다시 늘리지 않으면 2027년 6월 1일에 성립하는 재산세부터는 표준세율로 계산됩니다. 2026년 12월 24일에 확인한 지방세법에는 이 기간을 늘린 개정이 아직 공포되어 있지 않습니다. 이 계산기는 2026년분 기준입니다.</p>
<h2>함께 붙는 세금</h2>
<ul>
<li><strong>도시지역분</strong>: 도시지역 안의 주택에 과세표준의 ${p0(h, S.city, 2)}.</li>
<li><strong>지방교육세</strong>: 재산세 본세의 ${p0(h, S.edu)}. 도시지역분에는 붙지 않습니다.</li>
<li><strong>지역자원시설세</strong>: 건물분에 따로 계산되어 7월 고지서에 함께 나옵니다(이 계산기에는 없음).</li>
</ul>
<h2>종합부동산세와의 관계</h2>
<p>재산세는 구청이 집마다 매기는 지방세이고, ${h.a('jongbuse', '종합부동산세')}는 한 사람이 가진 주택 공시가격 합계가 기준금액을 넘을 때 12월에 세무서가 매기는 국세입니다. 같은 집에 두 세금이 겹치는 부분은 종합부동산세에서 빼 줍니다. 집을 살 때의 세금은 ${h.a('chwideukse', '취득세')} 페이지에 있습니다.</p>`;
    },
  },
  en: {
    slug: 'property-tax', nav: 'Property tax calculator', card: 'July and September bills from the official price',
    title: 'Property tax Korea 2026: home calculator, July and Sept',
    description: 'Property tax in Korea 2026: enter the home’s official price to apply the fair market ratio, single-home reduced rates and surtaxes, split in July and September.',
    h1: 'Property tax in Korea 2026: what will July and September cost?',
    intro: 'Property tax in Korea is billed on a home’s official price. Enter it, say whether it is the household’s only home, and see the amounts due in July and in September.',
    resume: (h) => {
      const S = h.P.js; const X = h.P.exemple.valeurs; const r = h.M.jaesanse(X.gongsi, true);
      return `Korean property tax on a home is charged to whoever owns it on 1 June. The tax base is the official price multiplied by a fair market value ratio: ${p0(h, S.ratio)} in general, but for a household’s only home in ${S.ratioOneYear} it is ${p0(h, S.ratioOne[0].rate)} up to an official price of ${h.man(S.ratioOne[0].upTo!)}, ${p0(h, S.ratioOne[1].rate)} up to ${h.man(S.ratioOne[1].upTo!)} and ${p0(h, S.ratioOne[2].rate)} above. Rates run from ${p0(h, S.bareme[0].rate, 2)} to ${p0(h, S.bareme[3].rate, 2)} of the base, or from ${p0(h, S.baremeOne[0].rate, 2)} to ${p0(h, S.baremeOne[3].rate, 2)} for an only home with an official price up to ${h.man(S.oneMaxGongsi)}. An urban area levy of ${p0(h, S.city, 2)} of the base and a local education tax of ${p0(h, S.edu)} of the property tax are added. Half is due from 16 to 31 July and half from 16 to 30 September. An only home with an official price of ${h.man(X.gongsi)} has a base of ${h.man(r.base)}, a property tax of ${h.man(r.tax)} and a yearly total of ${h.man(r.total)}. The reduced rates apply only to liabilities arising up to ${h.date(S.oneUntil)}.`;
    },
    faqs: (h) => {
      const S = h.P.js;
      return [
        { q: 'Who pays the year’s property tax when a home changes hands in June?', a: 'Whoever owns the home on 1 June, the assessment date, owes the whole year. If the balance is paid and ownership passes on 2 June, the seller owes both the July and September bills; if it passes on or before 1 June, the buyer does. Closing dates are often set with this in mind.' },
        { q: 'Do I have to apply for the single-home reduced rates?', a: `Usually not: the district office applies them from the resident register and property records. If a bill shows the standard rates, ask the tax division to check single-home status. The reduced rates stop at an official price of ${h.man(S.oneMaxGongsi)}, but the lower fair market value ratio also covers single homes above that price.` },
        { q: 'Is a small bill sent once only?', a: `When the property tax for the year is ${h.man(S.singleBillUpTo)} or less, the local ordinance may bill it all in July. Above that, it is split evenly between July and September, which is how the calculator divides it. Whether your district bills once depends on its ordinance.` },
        { q: 'Why does my bill differ from this estimate?', a: `Three things are missing here. The regional resource facility tax is added on the building. Caps limit how fast the tax base (about ${p0(h, S.baseCap)} a year) and the bill can rise, so after a jump in official prices the bill is lower than this estimate. And a local government may adjust the rates by ordinance.` },
      ];
    },
    body: (h) => {
      const S = h.P.js;
      return `
<h2>Property tax in Korea by official price</h2>
<p>Property tax, urban area levy and local education tax together; the regional resource facility tax is not included.</p>
${h.table(['Official price', 'Ratio for an only home', 'Only home', 'Other homes'], parPrix(h), `* standard rates above ${h.man(S.oneMaxGongsi)}`, ['l', 'r', 'r', 'r'])}
<h2>The rate tables</h2>
<p>Standard rates first, then the reduced rates for an only home with an official price up to ${h.man(S.oneMaxGongsi)}. Brackets refer to the tax base (official price × ratio).</p>
${h.table(['Tax base', 'Standard rate'], taux(h, S.bareme), h.src('js110'), ['l', 'r'])}
${h.table(['Tax base', 'Reduced rate, only home'], taux(h, S.baremeOne), h.src('js111b'), ['l', 'r'])}
<h2>What the fair market value ratio does</h2>
<p>It keeps part of the official price out of the tax base. For housing it is ${p0(h, S.ratio)}; for an only home the decree has set lower ratios year by year. Those for ${S.ratioOneYear} are ${p0(h, S.ratioOne[0].rate)}, ${p0(h, S.ratioOne[1].rate)} and ${p0(h, S.ratioOne[2].rate)}, and the provision says they apply only to property tax arising in ${S.ratioOneYear}. The ratios for 2027 have not been set.</p>
<h2>Reduced rates that end on 28 December 2026</h2>
<p>The single-home reduced rates carry a sunset clause: they apply only to tax liabilities arising up to ${h.date(S.oneUntil)}. Liability arises on 1 June, so the 2026 tax is covered; unless the National Assembly extends the clause, tax arising on 1 June 2027 will be computed at the standard rates. No amendment extending it had been promulgated when the Local Tax Act was read on 24 December 2026. This calculator shows the 2026 tax.</p>
<h2>What is added to the tax</h2>
<ul>
<li><strong>Urban area levy</strong>: ${p0(h, S.city, 2)} of the base for homes in urban areas.</li>
<li><strong>Local education tax</strong>: ${p0(h, S.edu)} of the property tax itself, not of the urban levy.</li>
<li><strong>Regional resource facility tax</strong>: computed on the building and billed in July (not in this calculator).</li>
</ul>
<h2>How it relates to holding tax</h2>
<p>Property tax is a local tax billed home by home by the district office. ${h.a('jongbuse', 'Holding tax')} is a national tax billed in December when the official prices of one person’s homes exceed an allowance; the part of the two taxes that overlaps is taken off the holding tax. The tax paid when buying is on the ${h.a('chwideukse', 'acquisition tax')} page.</p>`;
    },
  },
});
