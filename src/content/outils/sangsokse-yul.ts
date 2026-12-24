import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const tranches = (h: Helpers) => { let prev = 0; return h.P.sj.bareme.map((t) => { const top = t.upTo ?? prev; const r = [t.upTo === null ? (h.lang === 'ko' ? `${h.man(prev)} 초과` : `Over ${h.man(prev)}`) : (h.lang === 'ko' ? `${h.man(prev)} 초과 ~ ${h.man(t.upTo)} 이하` : `${h.man(prev)} to ${h.man(t.upTo)}`), p0(h, t.rate), h.man(h.M.marginal(top + 1, h.P.sj.bareme).deduct)]; prev = top; return r; }); };
const effectifs = (h: Helpers) => [1, 2.35, 5, 10, 20, 30, 50, 100].map((eok) => { const b = eok * 1e8; const m = h.M.marginal(b, h.P.sj.bareme); return [h.man(b), p0(h, m.rate), h.man(m.tax), p0(h, m.effective, 1)]; });

export default defineGuide({
  id: 'sangsokse-yul', group: 'se', order: 3, mini: 'sangsokse-yul',
  related: ['sangsokse', 'jeungyeose-yul', 'sangsok-pogi'],
  sources: ['sj26', 'sj27', 'sj69'],
  ko: {
    slug: 'sangsokse-yul', nav: '상속세율·누진공제', card: '과세표준으로 보는 구간 세율과 실효세율',
    title: '상속세율 2026: 구간별 세율·누진공제·실효세율',
    description: '상속세율 2026: 과세표준을 넣으면 10%~50% 다섯 구간 가운데 어디에 해당하는지, 누진공제액과 실효세율, 세대를 건너뛴 상속의 할증까지 계산합니다.',
    h1: '상속세율 2026: 내 과세표준은 몇 퍼센트 구간일까',
    intro: '상속세율은 과세표준이 커질수록 높아지는 다섯 구간입니다. 과세표준을 넣으면 적용 구간, 누진공제액, 실제로 부담하는 비율을 보여 드립니다.',
    resume: (h) => {
      const S = h.P.sj; const X = h.P.exemple.valeurs; const m = h.M.marginal(X.base, S.bareme);
      return `상속세율은 재산 전체가 아니라 공제를 모두 뺀 과세표준에 적용합니다. 구간은 다섯 개입니다. ${h.man(S.bareme[0].upTo!)} 이하는 ${p0(h, S.bareme[0].rate)}, ${h.man(S.bareme[1].upTo!)} 이하는 ${p0(h, S.bareme[1].rate)}, ${h.man(S.bareme[2].upTo!)} 이하는 ${p0(h, S.bareme[2].rate)}, ${h.man(S.bareme[3].upTo!)} 이하는 ${p0(h, S.bareme[3].rate)}, 그보다 많으면 ${p0(h, S.bareme[4].rate)}입니다. 높은 세율은 그 구간을 넘는 부분에만 붙습니다. 그래서 세액을 구할 때는 과세표준에 해당 구간의 세율을 곱한 뒤 누진공제액을 뺍니다. 예를 들어 과세표준이 ${h.man(X.base)}이면 ${p0(h, m.rate)} 구간이고, 누진공제액 ${h.man(m.deduct)}을 빼면 산출세액은 ${h.man(m.tax)}입니다. 과세표준 대비 실효세율은 ${p0(h, m.effective, 1)}로 구간 세율보다 낮습니다. 상속인이 자녀가 아닌 손자녀이면 세액에 ${p0(h, S.skip.rate)}를 더하고, 기한 안에 신고하면 ${p0(h, S.filingCredit)}를 뺍니다. 증여세도 같은 세율표를 씁니다. 구간과 금액은 2026년 현재 시행 중인 법 조문 그대로입니다.`;
    },
    faqs: (h) => {
      const S = h.P.sj;
      return [
        { q: '상속세 최고세율 50%는 재산의 절반을 낸다는 뜻인가요?', a: `아닙니다. ${p0(h, S.bareme[4].rate)}는 과세표준 가운데 ${h.man(S.bareme[3].upTo!)}을 넘는 부분에만 적용됩니다. 과세표준이 ${h.man(50e8)}이면 산출세액은 ${h.man(h.M.sjTax(50e8))}으로 실효세율은 ${p0(h, h.M.marginal(50e8, S.bareme).effective, 1)}입니다. 게다가 과세표준은 재산에서 공제를 뺀 금액이므로 재산 전체 대비 비율은 더 낮습니다. 최고세율만 보고 어림하면 실제 세금보다 훨씬 크게 잡게 됩니다.` },
        { q: '누진공제액은 무엇인가요?', a: `구간마다 세율이 다르기 때문에 생기는 차이를 한 번에 빼 주는 금액입니다. 과세표준 전체에 가장 높은 구간의 세율을 곱하면 낮은 구간에도 높은 세율을 매긴 셈이 되므로, 그만큼을 뺍니다. ${p0(h, S.bareme[1].rate)} 구간은 ${h.man(h.M.marginal(S.bareme[1].upTo!, S.bareme).deduct)}, ${p0(h, S.bareme[2].rate)} 구간은 ${h.man(h.M.marginal(S.bareme[2].upTo!, S.bareme).deduct)}입니다. 표의 금액을 그대로 빼면 구간별로 따로 계산해 더한 것과 같은 결과가 나옵니다.` },
        { q: '손자녀에게 바로 물려주면 세금이 얼마나 늘어나나요?', a: `손자녀가 받는 재산에 해당하는 상속세액에 ${p0(h, S.skip.rate)}가 더해집니다. 손자녀가 미성년자이고 받는 재산이 ${h.man(S.skip.bigOver)}을 넘으면 ${p0(h, S.skip.rateMinorBig)}입니다. 자녀가 먼저 사망해 손자녀가 대신 상속받는 대습상속에는 할증이 없습니다. 유언으로 일부만 손자녀에게 준 경우에는 그 비율만큼만 더합니다. 계산기에서 해당 항목을 고르면 더해지는 금액을 볼 수 있습니다.` },
        { q: '과세표준은 어떻게 구하나요?', a: `남긴 재산에서 빚과 장례비를 빼고 사전증여를 더한 과세가액에서, 일괄공제 ${h.man(S.lump)}, 배우자 공제, 금융재산 공제 등을 뺀 금액입니다. 과세표준이 50만 원에 못 미치면 상속세를 매기지 않습니다. 재산과 가족 구성으로 과세표준부터 구하려면 상속세 계산기를 쓰십시오. 공제가 과세가액보다 크면 과세표준은 0원입니다.` },
      ];
    },
    body: (h) => {
      const S = h.P.sj;
      return `
<h2>상속세율 구간표</h2>
${h.table(['과세표준', '세율', '누진공제액'], tranches(h), `${h.src('sj26')} (${h.date(h.P.sources.sj26.published!)} 시행 판)`, ['l', 'r', 'r'])}
<p>세액 = 과세표준 × 세율 − 누진공제액. 두 번째 구간이라면 과세표준에 ${p0(h, S.bareme[1].rate)}를 곱하고 ${h.man(h.M.marginal(S.bareme[1].upTo!, S.bareme).deduct)}을 뺍니다.</p>
<h2>과세표준별 세액과 실효세율</h2>
${h.table(['과세표준', '구간 세율', '산출세액', '실효세율'], effectifs(h), undefined, ['l', 'r', 'r', 'r'])}
<p>실효세율은 산출세액을 과세표준으로 나눈 값입니다. 구간 세율은 마지막 1원에 붙는 세율이고, 실효세율은 전체에 평균적으로 붙는 세율입니다. 둘의 차이가 누진공제액입니다.</p>
<h2>구간을 넘을 때 세금이 갑자기 뛰지 않습니다</h2>
<p>과세표준이 ${h.man(S.bareme[1].upTo!)}에서 1만 원 늘어난다고 전체에 ${p0(h, S.bareme[2].rate)}가 붙지 않습니다. 늘어난 1만 원에만 ${p0(h, S.bareme[2].rate)}가 붙어 세금은 3천 원 늘어납니다. 그래서 구간 경계를 피하려고 재산을 줄여 신고할 이유가 없습니다.</p>
<h2>세대를 건너뛴 상속의 할증</h2>
<p>상속인이나 유언으로 재산을 받는 사람이 고인의 자녀가 아닌 손자녀·증손자녀이면, 그 사람이 받는 재산의 비율만큼 산출세액에 ${p0(h, S.skip.rate)}를 더합니다. 미성년자가 ${h.man(S.skip.bigOver)} 넘게 받으면 ${p0(h, S.skip.rateMinorBig)}입니다. 계산기는 전부 손자녀가 받는 경우로 계산하므로, 일부만 받는다면 그 비율을 곱해 보십시오. 자녀가 이미 사망해 손자녀가 그 순위를 이어받는 경우는 제외됩니다.</p>
<h2>신고세액공제와 내는 방법</h2>
<p>기한 안에 신고하면 산출세액(할증 포함)의 ${p0(h, S.filingCredit)}를 뺍니다. 납부할 세액이 1천만 원을 넘으면 일부를 납부기한 뒤 2개월 안에 나눠 낼 수 있습니다. 공제부터 계산하려면 ${h.a('sangsokse', '상속세 계산기')}를, 생전에 나눠 주는 편이 나은지 보려면 ${h.a('jeungyeose-yul', '증여세율 비교')}를 보십시오.</p>
<h2>세율 개정 논의</h2>
<p>최고세율과 구간을 바꾸자는 법안은 여러 차례 나왔지만, ${h.date(h.P.retrieved_at)}에 확인한 시행 중인 조문은 위 표와 같습니다. 2026년 12월 22일 공포된 개정(법률 제22150호)도 이 표를 바꾸지 않아 2027년에도 같습니다.</p>`;
    },
  },
  en: {
    slug: 'inheritance-tax-rates', nav: 'Inheritance tax rates', card: 'Bracket, progressive deduction and effective rate for a tax base',
    title: 'Inheritance tax rates Korea 2026: brackets, effective rate',
    description: 'Inheritance tax rates in Korea 2026: enter the tax base to see which of the five brackets from 10% to 50% applies, the progressive deduction and effective rate.',
    h1: 'Inheritance tax rates in Korea 2026: which bracket applies to my tax base?',
    intro: 'Inheritance tax rates in Korea rise through five brackets as the tax base grows. Enter the base to see the bracket reached, the progressive deduction and the share really paid.',
    resume: (h) => {
      const S = h.P.sj; const X = h.P.exemple.valeurs; const m = h.M.marginal(X.base, S.bareme);
      return `Korean inheritance tax rates apply to the tax base left after all deductions, not to the whole estate. There are five brackets: ${p0(h, S.bareme[0].rate)} up to ${h.man(S.bareme[0].upTo!)}, ${p0(h, S.bareme[1].rate)} up to ${h.man(S.bareme[1].upTo!)}, ${p0(h, S.bareme[2].rate)} up to ${h.man(S.bareme[2].upTo!)}, ${p0(h, S.bareme[3].rate)} up to ${h.man(S.bareme[3].upTo!)} and ${p0(h, S.bareme[4].rate)} above. A higher rate bites only on the slice above each limit, which is why the tax is computed as the base times the rate of the bracket reached, less a progressive deduction. A base of ${h.man(X.base)} falls in the ${p0(h, m.rate)} bracket; after the progressive deduction of ${h.man(m.deduct)} the tax is ${h.man(m.tax)}, an effective rate of ${p0(h, m.effective, 1)} on the base, below the bracket rate. When a grandchild inherits in place of a living child, ${p0(h, S.skip.rate)} is added to the tax, and filing on time takes ${p0(h, S.filingCredit)} off. Gift tax uses the same schedule.`;
    },
    faqs: (h) => {
      const S = h.P.sj;
      return [
        { q: 'Does the 50% top rate mean half the estate goes in tax?', a: `No. The ${p0(h, S.bareme[4].rate)} rate applies only to the part of the tax base above ${h.man(S.bareme[3].upTo!)}. On a base of ${h.man(50e8)} the tax is ${h.man(h.M.sjTax(50e8))}, an effective rate of ${p0(h, h.M.marginal(50e8, S.bareme).effective, 1)}. And since the base is the estate after deductions, the share of the whole estate is lower still.` },
        { q: 'What is the progressive deduction?', a: `It is the amount that corrects for the lower rates on the first slices. Multiplying the whole base by the top bracket rate overtaxes the lower slices, so a fixed amount is taken off: ${h.man(h.M.marginal(S.bareme[1].upTo!, S.bareme).deduct)} in the ${p0(h, S.bareme[1].rate)} bracket and ${h.man(h.M.marginal(S.bareme[2].upTo!, S.bareme).deduct)} in the ${p0(h, S.bareme[2].rate)} bracket, for example.` },
        { q: 'How much more is due when a grandchild inherits directly?', a: `The tax on what the grandchild receives rises by ${p0(h, S.skip.rate)}, or by ${p0(h, S.skip.rateMinorBig)} when the grandchild is a minor receiving more than ${h.man(S.skip.bigOver)}. There is no surcharge when the grandchild takes the place of a parent who died first. If a will gives the grandchild only part of the estate, the surcharge applies to that share only.` },
        { q: 'How do I get from the estate to the tax base?', a: `Take the estate, subtract debts and funeral costs, add back earlier gifts, then subtract the deductions: the lump sum of ${h.man(S.lump)}, the spouse deduction, the financial assets deduction and so on. No inheritance tax is charged when the base is under ₩500,000. The inheritance tax calculator does these steps from the estate and the family.` },
      ];
    },
    body: (h) => {
      const S = h.P.sj;
      return `
<h2>Inheritance tax rates in Korea: the brackets</h2>
${h.table(['Tax base', 'Rate', 'Progressive deduction'], tranches(h), `${h.src('sj26')} (version in force since ${h.date(h.P.sources.sj26.published!)})`, ['l', 'r', 'r'])}
<p>Tax = base × rate − progressive deduction. In the second bracket, multiply the base by ${p0(h, S.bareme[1].rate)} and take off ${h.man(h.M.marginal(S.bareme[1].upTo!, S.bareme).deduct)}.</p>
<h2>Tax and effective rate by tax base</h2>
${h.table(['Tax base', 'Bracket rate', 'Tax', 'Effective rate'], effectifs(h), undefined, ['l', 'r', 'r', 'r'])}
<p>The effective rate is the tax divided by the base. The bracket rate is what the last won bears; the effective rate is the average over the whole base. The progressive deduction is the gap between the two.</p>
<h2>Crossing a limit never makes the tax jump</h2>
<p>When the base moves ₩10,000 past ${h.man(S.bareme[1].upTo!)}, the ${p0(h, S.bareme[2].rate)} rate applies to those ₩10,000 only, adding ₩3,000 of tax. There is nothing to gain from keeping a base just under a limit.</p>
<h2>The generation-skipping surcharge</h2>
<p>When an heir or legatee is a grandchild or great-grandchild rather than a child of the deceased, ${p0(h, S.skip.rate)} is added to the tax in proportion to what that person receives, or ${p0(h, S.skip.rateMinorBig)} for a minor receiving more than ${h.man(S.skip.bigOver)}. The calculator assumes the grandchild receives everything; for a partial share, apply that share to the surcharge. A grandchild who inherits because the parent has already died is not surcharged.</p>
<h2>Filing credit and payment</h2>
<p>Filing on time takes ${p0(h, S.filingCredit)} off the tax, surcharge included. When more than ₩10 million is payable, part can be paid within two months after the deadline. To start from the estate and its deductions, use the ${h.a('sangsokse', 'inheritance tax calculator')}; to weigh lifetime gifts against inheritance, see the ${h.a('jeungyeose-yul', 'gift tax rate comparison')}.</p>
<h2>Proposals to change the rates</h2>
<p>Bills to change the top rate and the brackets have been tabled several times, but the provision in force as read on ${h.date(h.P.retrieved_at)} is the table above. The amendment promulgated on 22 December 2026 (Act No. 22150) did not change it, so the table is the same in 2027.</p>`;
    },
  },
});
