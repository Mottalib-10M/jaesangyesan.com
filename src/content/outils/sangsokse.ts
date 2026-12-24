import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number) => h.pct(x, 0);
const ex = (h: Helpers) => { const X = h.P.exemple.valeurs; return { X, r: h.M.inheritance({ assets: X.assets, fin: X.fin, debts: X.debts, funeral: 0, spouse: true, spouseGets: X.spGets, children: X.children }), death: h.M.mkDate(X.y, X.m, X.d) }; };
/** Impôt selon la taille de la succession, même famille (conjoint + 2 enfants, conjoint reçoit sa part légale, 20 % d'actifs financiers). */
const parTaille = (h: Helpers) => [5, 10, 15, 20, 30, 50].map((eok) => {
  const a = eok * 1e8; const r = h.M.inheritance({ assets: a, fin: a * 0.2, debts: 0, funeral: 0, spouse: true, spouseGets: a * 1.5 / 3.5, children: 2 });
  return [h.man(a), h.man(r.deductions), h.man(r.base), h.man(r.due)];
});

export default defineGuide({
  id: 'sangsokse', group: 'se', order: 1, mini: 'sangsokse',
  related: ['sangsokse-yul', 'sangsok-pogi', 'jeungyeose', 'yuryubun'],
  sources: ['sj13', 'sjr9', 'sj18', 'sj26', 'sj67', 'sj69'],
  ko: {
    slug: 'sangsokse', nav: '상속세 계산기', card: '재산과 가족 구성으로 낼 상속세와 신고기한',
    title: '상속세 계산기 2026: 공제·세율·신고기한',
    description: '상속세 계산기 2026: 재산, 빚, 배우자와 자녀 수를 넣으면 일괄공제·배우자공제·금융재산공제를 빼고 낼 세금과 신고기한을 시행 중인 법대로 계산합니다.',
    h1: '상속세 계산기 2026: 우리 가족은 얼마를 낼까',
    intro: '이 상속세 계산기는 남긴 재산에서 빚과 공제를 빼고 세율을 적용합니다. 재산과 가족 구성만 넣으면 낼 상속세와 신고 마지막 날이 나옵니다.',
    resume: (h) => {
      const e = ex(h); const S = h.P.sj;
      return `상속세는 고인이 남긴 재산에서 빚과 장례비를 빼고, 사망 전 ${S.giftBackHeirYears}년 안에 상속인에게 미리 준 재산을 더한 과세가액에서 출발합니다. 여기서 공제를 뺍니다. 기초공제 ${h.man(S.basic)}과 자녀 1명당 ${h.man(S.child)} 같은 인적공제를 더한 금액이 ${h.man(S.lump)}보다 적으면 일괄공제 ${h.man(S.lump)}을 씁니다. 배우자가 있으면 실제로 받는 금액을 최소 ${h.man(S.spouseMin)}, 최대 ${h.man(S.spouseMax)}까지 빼고, 예금·주식 같은 금융재산은 ${p0(h, S.fin.rate)}(최대 ${h.man(S.fin.max)})를 더 뺍니다. 남은 과세표준에 ${p0(h, S.bareme[0].rate)}~${p0(h, S.bareme[4].rate)} 세율을 적용하고, 기한 안에 신고하면 세액의 ${p0(h, S.filingCredit)}를 깎습니다. 예를 들어 재산 ${h.man(e.X.assets)}, 빚 ${h.man(e.X.debts)}을 남기고 배우자와 자녀 ${e.X.children}명이 상속하면 과세표준 ${h.man(e.r.base)}, 낼 세금은 ${h.man(e.r.due)}입니다. 신고와 납부는 사망한 달의 말일부터 ${S.inheritMonths}개월 안에 합니다.`;
    },
    faqs: (h) => {
      const S = h.P.sj;
      return [
        { q: '상속세는 재산이 얼마부터 내나요?', a: `정해진 금액은 없고 공제에 달려 있습니다. 배우자와 자녀가 함께 상속받으면 일괄공제 ${h.man(S.lump)}과 배우자 공제 최소 ${h.man(S.spouseMin)}을 합쳐 ${h.man(S.lump + S.spouseMin)}까지는 대개 세금이 없습니다. 배우자가 없고 자녀만 있으면 ${h.man(S.lump)}, 배우자만 단독으로 상속받으면 일괄공제를 쓸 수 없어 기초공제 ${h.man(S.basic)}과 배우자 공제가 기준이 됩니다.` },
        { q: '상속세 신고를 안 하면 어떻게 되나요?', a: `일괄공제 ${h.man(S.lump)}은 신고하지 않아도 적용되지만, 신고세액공제 ${p0(h, S.filingCredit)}를 받지 못하고 무신고·납부지연 가산세가 붙습니다. 배우자 공제를 실제 받은 금액만큼 받으려면 신고기한 다음 날부터 9개월 안에 상속재산을 나누고 등기나 명의이전까지 마쳐야 합니다. 그때까지 나누지 못하면 배우자 공제는 최소 금액만 인정됩니다.` },
        { q: '사망 전에 자녀에게 준 재산도 상속세에 들어가나요?', a: `들어갑니다. 상속인에게 준 것은 사망 전 ${S.giftBackHeirYears}년, 상속인이 아닌 사람에게 준 것은 ${S.giftBackOtherYears}년 안의 증여가 과세가액에 더해집니다. 그때 낸 증여세는 상속세에서 빼 주므로 두 번 내지는 않습니다. 이 계산기는 더해지는 금액만 반영하고 이미 낸 증여세는 빼지 않으므로, 사전증여가 있었다면 실제 세금은 결과보다 적을 수 있습니다.` },
        { q: '상속세를 한 번에 낼 돈이 없으면요?', a: '납부할 세액이 1천만 원을 넘으면 그 일부를 납부기한이 지난 뒤 2개월 안에 나눠 낼 수 있습니다. 금액이 더 크면 담보를 제공하고 여러 해에 걸쳐 내는 연부연납을 세무서에 신청할 수 있습니다. 연부연납의 요건과 기간, 이자에 해당하는 가산금은 세무서에 확인하십시오. 부동산으로 내는 물납은 요건이 까다롭습니다.' },
      ];
    },
    body: (h) => {
      const e = ex(h); const S = h.P.sj;
      return `
<h2>상속세 계산기가 쓰는 계산 순서</h2>
<ol>
<li><strong>과세가액</strong>: 재산 − 빚·공과금 − 장례비 + 사전증여. 장례비는 증빙이 없어도 ${h.man(S.funeral.min)}, 증빙이 있으면 ${h.man(S.funeral.max)}까지, 봉안시설·자연장지 비용은 따로 ${h.man(S.funeral.bonganMax)}까지 인정됩니다.</li>
<li><strong>공제</strong>: 일괄공제(또는 기초·인적공제), 배우자 공제, 금융재산 공제, 동거주택 공제.</li>
<li><strong>세액</strong>: 과세표준 × 세율 − 누진공제. 자세한 구간은 ${h.a('sangsokse-yul', '상속세율')} 페이지에 있습니다.</li>
<li><strong>신고세액공제</strong>: 기한 안에 신고하면 ${p0(h, S.filingCredit)}.</li>
</ol>
<h2>공제 한눈에 보기</h2>
${h.table(['공제', '금액', '조건'], [
  ['기초공제', h.man(S.basic), '누구나'],
  ['자녀공제', `1명당 ${h.man(S.child)}`, '태아 포함'],
  ['미성년자공제', `${h.man(S.minorPerYear)} × ${S.minorAge}세까지 남은 햇수`, '1년 미만은 1년으로'],
  ['연로자공제', `1명당 ${h.man(S.senior)}`, `${S.seniorAge}세 이상 동거가족`],
  ['일괄공제', h.man(S.lump), '기초공제 + 인적공제 대신 선택'],
  ['배우자 상속공제', `${h.man(S.spouseMin)} ~ ${h.man(S.spouseMax)}`, '실제 받은 금액, 법정상속분 한도'],
  ['금융재산 상속공제', `순금융재산의 ${p0(h, S.fin.rate)}, 최대 ${h.man(S.fin.max)}`, `${h.man(S.fin.allUpTo)} 이하면 전액`],
  ['동거주택 상속공제', `최대 ${h.man(S.cohab.max)}`, `${S.cohab.years}년 이상 함께 산 1주택, 자녀가 상속`],
], h.src('sj18'))}
<p>공제를 모두 더해도 과세가액을 넘을 수는 없습니다. 과세가액이 ${h.man(S.capGiftsOver)}을 넘는 경우에는 사전증여로 더해진 금액만큼 공제 한도가 줄어듭니다.</p>
<h2>재산 규모별 상속세</h2>
<p>배우자와 자녀 2명이 상속하고, 배우자가 법정상속분을 받으며, 재산의 20%가 금융재산이고 빚이 없다고 볼 때의 금액입니다.</p>
${h.table(['남긴 재산', '공제 합계', '과세표준', '낼 상속세'], parTaille(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>배우자 공제가 금액을 가장 크게 바꿉니다</h2>
<p>배우자 공제는 배우자가 실제로 받는 금액만큼 빼 주되, 법정상속분(자녀와 함께면 자녀 1명 몫의 1.5배)에 해당하는 금액과 ${h.man(S.spouseMax)} 가운데 작은 금액이 한도입니다. 받는 금액이 ${h.man(S.spouseMin)}보다 적거나 아예 없어도 ${h.man(S.spouseMin)}은 뺍니다. 위 가족의 예에서 배우자가 ${h.man(e.X.spGets)}을 받으면 공제는 ${h.man(e.r.spouse)}입니다. 배우자가 한 푼도 받지 않는다면 공제가 ${h.man(S.spouseMin)}으로 줄어 세금이 늘어납니다.</p>
<h2>신고기한과 그 전에 정할 일</h2>
<p>신고와 납부는 사망한 달의 말일부터 ${S.inheritMonths}개월(고인이나 상속인이 모두 외국에 주소를 둔 경우 ${S.inheritMonthsAbroad}개월) 안에 고인의 주소지 세무서에 합니다. ${h.date(e.death)}에 돌아가셨다면 ${h.date(h.M.endOfMonthPlus(e.death, S.inheritMonths))}까지입니다. 상속세보다 먼저 오는 기한이 있습니다. 빚이 더 많을 수 있다면 사망 사실을 안 날부터 ${h.P.civil.optMonths}개월 안에 ${h.a('sangsok-pogi', '상속포기')}나 ${h.a('hanjeong-seungin', '한정승인')}을 해야 합니다.</p>
<h2>개정안에 대해</h2>
<p>상속세 공제와 세율을 바꾸자는 논의는 해마다 있지만, 이 페이지는 ${h.date(h.P.retrieved_at)}에 확인한 시행 중인 조문(${h.date(h.P.sources.sj26.published!)} 시행 판)만 씁니다. 2026년 12월 22일 공포된 개정(법률 제22150호)은 2027년 상속분의 세율과 이 페이지의 공제를 바꾸지 않았습니다.</p>`;
    },
  },
  en: {
    slug: 'inheritance-tax', nav: 'Inheritance tax calculator', card: 'Tax due and filing deadline from the estate and the family',
    title: 'Inheritance tax Korea 2026: calculator, deductions, date',
    description: 'Inheritance tax in Korea 2026: enter the estate, debts, spouse and children to get the lump-sum, spouse and financial deductions, the tax due and the deadline.',
    h1: 'Inheritance tax in Korea 2026: what will the family pay?',
    intro: 'Inheritance tax in Korea is charged on what the deceased left, less debts and deductions. Enter the estate and the family to see the tax due and the last day to file.',
    resume: (h) => {
      const e = ex(h); const S = h.P.sj;
      return `Korean inheritance tax starts from the taxable estate: everything the deceased left, less debts and funeral costs, plus gifts made to heirs in the ${S.giftBackHeirYears} years before death. Deductions come next. If the basic deduction of ${h.man(S.basic)} plus personal deductions such as ${h.man(S.child)} per child comes to less than ${h.man(S.lump)}, the lump-sum deduction of ${h.man(S.lump)} applies instead. A surviving spouse deducts what he or she actually receives, at least ${h.man(S.spouseMin)} and at most ${h.man(S.spouseMax)}, and ${p0(h, S.fin.rate)} of net financial assets comes off as well, up to ${h.man(S.fin.max)}. The remaining tax base is taxed at ${p0(h, S.bareme[0].rate)} to ${p0(h, S.bareme[4].rate)}, and filing on time takes ${p0(h, S.filingCredit)} off the tax. For an estate of ${h.man(e.X.assets)} with ${h.man(e.X.debts)} of debt, left to a spouse and ${e.X.children} children, the base is ${h.man(e.r.base)} and the tax due ${h.man(e.r.due)}. The return and payment are due within ${S.inheritMonths} months of the end of the month of death.`;
    },
    faqs: (h) => {
      const S = h.P.sj;
      return [
        { q: 'From what estate value is inheritance tax due in Korea?', a: `There is no fixed threshold; it depends on the deductions. With a spouse and children, the lump-sum deduction of ${h.man(S.lump)} and the minimum spouse deduction of ${h.man(S.spouseMin)} mean that up to ${h.man(S.lump + S.spouseMin)} usually bears no tax. With children only, the figure is ${h.man(S.lump)}. A spouse who is the sole heir cannot use the lump sum, so the basic deduction of ${h.man(S.basic)} and the spouse deduction apply.` },
        { q: 'What if no inheritance tax return is filed?', a: `The lump-sum deduction of ${h.man(S.lump)} still applies, but the ${p0(h, S.filingCredit)} filing credit is lost and penalties for non-filing and late payment are added. To deduct what the spouse really receives, the estate must be divided, with registrations completed, within nine months of the day after the filing deadline.` },
        { q: 'Are gifts made before death added back?', a: `Yes: gifts to heirs in the last ${S.giftBackHeirYears} years and gifts to others in the last ${S.giftBackOtherYears} years are added to the taxable estate. Gift tax paid at the time is credited against inheritance tax, so it is not paid twice. This calculator adds the gifts back but does not credit the gift tax already paid.` },
        { q: 'Can a non-resident heir file later?', a: `The deadline is ${S.inheritMonths} months from the end of the month of death, extended to ${S.inheritMonthsAbroad} months when the deceased or all the heirs have their address abroad. The return goes to the tax office of the deceased’s last address in Korea.` },
      ];
    },
    body: (h) => {
      const e = ex(h); const S = h.P.sj;
      return `
<h2>How inheritance tax in Korea is worked out</h2>
<ol>
<li><strong>Taxable estate</strong>: assets − debts and public charges − funeral costs + earlier gifts. Funeral costs are allowed at ${h.man(S.funeral.min)} without receipts and up to ${h.man(S.funeral.max)} with them, plus up to ${h.man(S.funeral.bonganMax)} for a columbarium or natural burial site.</li>
<li><strong>Deductions</strong>: lump sum (or basic and personal), spouse, financial assets, shared home.</li>
<li><strong>Tax</strong>: base × rate − progressive deduction; the brackets are on the ${h.a('sangsokse-yul', 'inheritance tax rates')} page.</li>
<li><strong>Filing credit</strong>: ${p0(h, S.filingCredit)} off when filed on time.</li>
</ol>
<h2>The deductions at a glance</h2>
${h.table(['Deduction', 'Amount', 'Condition'], [
  ['Basic', h.man(S.basic), 'Every estate'],
  ['Children', `${h.man(S.child)} each`, 'Includes an unborn child'],
  ['Minors', `${h.man(S.minorPerYear)} × years to age ${S.minorAge}`, 'Part of a year counts as one'],
  ['Elderly', `${h.man(S.senior)} each`, `Co-resident family aged ${S.seniorAge} or over`],
  ['Lump sum', h.man(S.lump), 'Instead of basic + personal'],
  ['Spouse', `${h.man(S.spouseMin)} to ${h.man(S.spouseMax)}`, 'Amount received, within the statutory share'],
  ['Financial assets', `${p0(h, S.fin.rate)} of the net amount, up to ${h.man(S.fin.max)}`, `In full up to ${h.man(S.fin.allUpTo)}`],
  ['Shared home', `Up to ${h.man(S.cohab.max)}`, `Only home, shared for ${S.cohab.years}+ years, inherited by a child`],
], h.src('sj18'))}
<p>Total deductions cannot exceed the taxable estate, and when the estate is above ${h.man(S.capGiftsOver)} the ceiling is reduced by gifts added back.</p>
<h2>Tax by size of estate</h2>
<p>Figures for a spouse and two children, the spouse taking the statutory share, 20% of the estate in financial assets and no debt.</p>
${h.table(['Estate', 'Total deductions', 'Tax base', 'Tax due'], parTaille(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>The spouse deduction moves the result most</h2>
<p>The spouse deduction equals what the spouse actually receives, capped at the value of the statutory share (one and a half times a child’s share) and at ${h.man(S.spouseMax)}. Even if the spouse receives less than ${h.man(S.spouseMin)}, or nothing, ${h.man(S.spouseMin)} is deducted. In the example family the spouse receives ${h.man(e.X.spGets)} and deducts ${h.man(e.r.spouse)}; if she took nothing the deduction would fall to ${h.man(S.spouseMin)} and the tax would rise.</p>
<h2>The deadline, and what comes before it</h2>
<p>For a death on ${h.date(e.death)}, the return and payment are due by ${h.date(h.M.endOfMonthPlus(e.death, S.inheritMonths))}. An earlier deadline matters more when debts may exceed assets: within ${h.P.civil.optMonths} months of learning of the death, heirs must ${h.a('sangsok-pogi', 'renounce')} or file a ${h.a('hanjeong-seungin', 'qualified acceptance')}.</p>
<h2>About reform proposals</h2>
<p>Changes to inheritance deductions and rates are debated most years. This page uses only the provisions in force, in the version effective since ${h.date(h.P.sources.sj26.published!)}, as read on ${h.date(h.P.retrieved_at)}. The amendment promulgated on 22 December 2026 (Act No. 22150) leaves the rates and the deductions on this page unchanged for deaths in 2027.</p>`;
    },
  },
});
