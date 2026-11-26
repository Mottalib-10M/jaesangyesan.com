import { defineGuide, type Helpers } from '../../lib/guide-types';

const frac = (h: Helpers, x: number) => { for (let d = 1; d <= 60; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return h.lang === 'ko' ? `${d}분의 ${n}` : `${n}/${d}`; } return String(x); };
const cas = (h: Helpers) => {
  const X = h.P.exemple.valeurs; const net = X.assets - X.debts;
  const L: Array<[string, string, 'child' | 'spouse' | 'parent', boolean, number, number]> = [
    ['배우자 + 자녀 2명', 'Spouse and two children', 'child', true, 2, 0], ['배우자 + 자녀 2명', 'Spouse and two children', 'spouse', true, 2, 0],
    ['자녀 2명 (배우자 없음)', 'Two children, no spouse', 'child', false, 2, 0], ['자녀 1명 + 배우자', 'One child and spouse', 'child', true, 1, 0],
    ['배우자 + 부모 2명 (자녀 없음)', 'Spouse and two parents, no children', 'parent', true, 0, 2], ['배우자 + 부모 2명 (자녀 없음)', 'Spouse and two parents, no children', 'spouse', true, 0, 2],
  ];
  const WHO = { child: ['자녀 1명', 'One child'], spouse: ['배우자', 'Spouse'], parent: ['부모 1명', 'One parent'] };
  return L.map(([ko, en, me, sp, ch, pa]) => { const r = h.M.forcedShare({ estate: X.assets, gifts: 0, debts: X.debts, me, spouse: sp, children: ch, parents: pa, received: 0 }); return [h.lang === 'ko' ? ko : en, WHO[me][h.lang === 'ko' ? 0 : 1], frac(h, r.share), frac(h, r.share * r.frac), h.man(Math.round(net * r.share * r.frac / 1e4) * 1e4)]; });
};

export default defineGuide({
  id: 'yuryubun', group: 'sangsok', order: 3, mini: 'yuryubun',
  related: ['sangsokse', 'sangsok-pogi', 'jeungyeose'],
  sources: ['mb1112', 'mb1000'],
  ko: {
    slug: 'yuryubun', nav: '유류분 계산기', card: '유언·증여로 몫이 줄었을 때 최소한 받을 금액',
    title: '유류분 계산기 2026: 내 최소 상속분과 청구 기한',
    description: '유류분 계산기 2026: 재산, 증여, 빚, 가족 구성을 넣으면 법정상속분의 2분의 1(직계존속 3분의 1)인 유류분과 부족액, 1년·10년 청구 기한을 계산합니다.',
    h1: '유류분 계산기 2026: 최소한 얼마를 받을 수 있을까',
    intro: '유류분 계산기는 유언이나 생전 증여로 내 몫이 사라졌을 때 법이 지켜 주는 최소 금액을 알려 드립니다. 재산과 가족 구성을 넣어 보세요.',
    resume: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil; const r = h.M.forcedShare({ estate: X.assets, gifts: 0, debts: X.debts, me: 'child', spouse: true, children: X.children, parents: 0, received: 0 });
      return `유류분은 고인이 유언이나 증여로 재산을 한쪽에 몰아주더라도 가까운 상속인이 최소한 받을 수 있도록 법이 남겨 둔 몫입니다. 권리자는 고인의 직계비속과 배우자, 그리고 직계비속이 없을 때의 직계존속입니다. 직계비속과 배우자는 법정상속분의 ${frac(h, V.forced.desc)}, 직계존속은 ${frac(h, V.forced.asc)}입니다. 형제자매는 2024년 4월 25일 헌법재판소 결정 이후 유류분 권리자가 아닙니다. 계산은 사망 당시 재산에 사망 전 1년 안의 증여(상속인이 받은 증여와 유류분권리자를 해칠 줄 알고 한 증여는 그 전의 것도 포함)를 더하고 빚을 뺀 금액에서 시작합니다. 예를 들어 재산 ${h.man(X.assets)}, 빚 ${h.man(X.debts)}을 남긴 아버지가 유언으로 전부를 한 자녀에게 주었고 배우자와 자녀 ${X.children}명이 있다면, 다른 자녀의 법정상속분은 ${frac(h, r.share)}, 유류분은 ${h.man(r.forced)}입니다. 받은 것이 그보다 적으면 부족한 만큼을 돈으로 청구할 수 있습니다. 청구는 증여나 유증 사실을 안 날부터 ${V.forcedKnowYears}년, 사망한 날부터 ${V.forcedMaxYears}년 안에 해야 합니다.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: '유류분 청구 기한 1년은 언제부터 세나요?', a: `상속이 개시된 사실과, 돌려받아야 할 증여나 유증이 있었다는 사실을 모두 안 때부터 ${V.forcedKnowYears}년입니다. 유언장을 보거나 등기부를 확인해 재산이 넘어간 것을 안 날이 보통 기준이 됩니다. 몰랐더라도 사망한 날부터 ${V.forcedMaxYears}년이 지나면 청구할 수 없습니다. 기한 안에 내용증명으로 반환 의사를 밝혀 두는 것이 일반적입니다.` },
        { q: '형제자매도 유류분을 청구할 수 있나요?', a: '할 수 없습니다. 헌법재판소가 2024년 4월 25일 형제자매의 유류분을 정한 조항을 위헌으로 결정해 그날부터 효력이 없어졌고, 2024년 9월 20일 개정으로 민법에서도 삭제되었습니다. 지금 유류분 권리자는 직계비속, 배우자, 그리고 직계비속이 없을 때의 직계존속뿐입니다. 형제자매는 앞 순위 상속인이 없을 때 상속인이 될 수는 있습니다.' },
        { q: '부모님을 오래 모셨는데 유류분에서 인정되나요?', a: '오래 함께 살며 간호하거나 재산을 늘리는 데 특별히 기여한 상속인은 상속재산분할 때 기여분을 주장할 수 있습니다. 또 2026년 1월 1일부터는 부양의무를 중대하게 위반하거나 고인에게 중대한 범죄행위를 한 상속인에 대해 가정법원에 상속권 상실을 청구할 수 있습니다. 구체적 금액은 법원이 정합니다.' },
        { q: '돌려받을 때 부동산 지분으로 받나요, 돈으로 받나요?', a: '2026년 3월 17일 이후 개시된 상속부터는 부족한 한도에서 그 재산의 가액, 즉 돈으로 청구합니다. 청구한 날부터 이자가 붙습니다. 그 전에 개시된 상속에는 종전 규정이 적용되어 원물 반환이 원칙이었습니다. 증여나 유증을 받은 사람이 여럿이면 각자 받은 가액의 비율대로 돌려줍니다.' },
      ];
    },
    body: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil;
      return `
<h2>유류분 계산기의 공식</h2>
<p>유류분 = (사망 당시 재산 + 더해지는 증여 − 빚) × 내 법정상속분 × 유류분 비율. 여기서 내가 이미 받은 것(상속분, 유증, 생전 증여)을 빼고 남는 금액이 청구할 수 있는 부족액입니다.</p>
<h2>가족 구성별 유류분</h2>
<p>재산 ${h.man(X.assets)}, 빚 ${h.man(X.debts)}, 더해지는 증여가 없는 경우입니다.</p>
${h.table(['상속인 구성', '청구하는 사람', '법정상속분', '유류분 (전체 대비)', '금액'], cas(h), h.src('mb1112'), ['l', 'l', 'r', 'r', 'r'])}
<p>법정상속분은 같은 순위끼리 똑같이 나누고, 배우자는 자녀나 부모 한 사람 몫의 1.5배를 받습니다. 자녀가 있으면 부모는 상속인이 아니므로 유류분도 없습니다.</p>
<h2>어떤 증여가 더해지나</h2>
<ul>
<li>사망 전 1년 안에 한 증여는 누구에게 준 것이든 더합니다.</li>
<li>주는 사람과 받는 사람이 유류분권리자에게 손해가 될 것을 알고 한 증여는 1년 전의 것도 더합니다.</li>
<li>공동상속인이 받은 증여(특별수익)는 판례상 시기와 상관없이 더하는 것이 원칙입니다. 다만 2026년 3월 17일 개정 민법은 오래 모시거나 재산을 늘리는 데 특별히 기여한 데 대한 보상으로 받은 증여를 기여에 상응하는 범위에서 빼도록 했고, 이 규정은 2024년 4월 25일 이후 개시된 상속에 적용됩니다. 범위는 법원이 판단합니다.</li>
</ul>
<p>증여받은 재산의 가액은 증여 때가 아니라 상속이 개시된 때를 기준으로 평가합니다. 오래전에 받은 부동산이 많이 올랐다면 오른 값으로 계산됩니다.</p>
<h2>청구 기한 두 가지</h2>
<p>안 날부터 ${V.forcedKnowYears}년과 사망일부터 ${V.forcedMaxYears}년 가운데 먼저 오는 날이 지나면 권리가 사라집니다. ${V.forcedKnowYears}년은 짧습니다. 상속세 신고(사망한 달의 말일부터 ${h.P.sj.inheritMonths}개월)를 준비하다 보면 금방 지나가므로, 유언 내용을 알게 되면 바로 날짜를 적어 두십시오.</p>
<h2>청구하는 방법</h2>
<p>먼저 증여나 유증을 받은 사람에게 반환을 요구하고, 합의가 안 되면 민사법원에 유류분반환청구 소송을 냅니다. 가정법원이 아니라 지방법원 관할입니다. 소송에서는 재산 평가, 더해지는 증여의 범위, 각자 받은 특별수익이 쟁점이 됩니다. 유류분으로 돈을 받으면 그만큼 상속재산을 받은 것으로 보아 ${h.a('sangsokse', '상속세')} 계산에도 영향을 줍니다.</p>
<h2>2024년과 2026년에 바뀐 것</h2>
<p>헌법재판소의 2024년 4월 25일 결정에 따라 형제자매의 유류분이 그날부터 없어졌고(조문 삭제는 2024년 9월 20일), 상속권 상실 선고 제도가 2026년 1월 1일 시행되었으며, 2026년 3월 17일 개정 민법은 유류분을 돈으로 돌려받는 가액 반환과 이자를 정했습니다. 이 페이지는 그 개정까지 반영한 ${h.date(h.P.sources.mb1112.published!)} 시행 민법을 ${h.date(h.P.retrieved_at)}에 확인해 썼습니다. 빚이 재산보다 많은 상속이라면 유류분보다 ${h.a('sangsok-pogi', '상속포기')}를 먼저 보십시오.</p>`;
    },
  },
  en: {
    slug: 'forced-heirship', nav: 'Forced share calculator', card: 'The minimum you keep when a will or gifts cut you out',
    title: 'Forced heirship Korea 2026: yuryubun share calculator',
    description: 'Forced heirship in Korea 2026: enter the estate, gifts, debts and family to get the reserved share, half the statutory share, the shortfall and claim deadlines.',
    h1: 'Forced heirship in Korea 2026: the minimum share you can claim',
    intro: 'Forced heirship in Korea (yuryubun) protects close heirs when a will or lifetime gifts leave them little or nothing. Enter the estate and the family to see the minimum share and the time limit to claim it.',
    resume: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil; const r = h.M.forcedShare({ estate: X.assets, gifts: 0, debts: X.debts, me: 'child', spouse: true, children: X.children, parents: 0, received: 0 });
      return `The forced share, yuryubun, is the part of an estate that Korean law reserves for close heirs even when the deceased gave everything to someone else by will or by gift. It belongs to descendants, to the spouse and, when there are no descendants, to ascendants: ${frac(h, V.forced.desc)} of the statutory share for descendants and the spouse, ${frac(h, V.forced.asc)} for ascendants. Siblings have had no forced share since the Constitutional Court’s decision of 25 April 2024. The base is the estate at death, plus gifts made in the year before death (and earlier ones made to heirs, or made knowing they would harm the reserved heirs), less the debts. If a father leaves ${h.man(X.assets)} and ${h.man(X.debts)} of debt, all willed to one child, with a spouse and ${X.children} children, the other child’s statutory share is ${frac(h, r.share)} and the forced share ${h.man(r.forced)}. Whoever received less can claim the shortfall in money. The claim must be made within ${V.forcedKnowYears} year of learning of the gift or bequest, and in any case within ${V.forcedMaxYears} years of the death.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: 'From when does the one-year limit run?', a: `From the time the heir knows both that the succession has opened and that a gift or bequest to be returned was made: usually the day the will is read or the land register shows the transfer. Even without that knowledge, the claim lapses ${V.forcedMaxYears} years after the death. Heirs normally send a certified letter demanding restitution within the period.` },
        { q: 'Can brothers and sisters claim a forced share?', a: 'No. The Constitutional Court struck down the siblings’ forced share on 25 April 2024, with effect from that day, and the provision was then deleted from the Civil Act by the amendment of 20 September 2024. Only descendants, the spouse and, failing descendants, ascendants hold a forced share today. Siblings can still inherit when no heir of a prior rank exists.' },
        { q: 'Is the share paid in money or in kind?', a: 'For successions opened from 17 March 2026, the heir claims payment of the value of the shortfall, in money, with interest from the day of the claim. Earlier successions fall under the former rule, where return of the asset itself was the principle. Several recipients return in proportion to what each received.' },
        { q: 'Does a foreign will avoid Korean forced heirship?', a: 'Not by itself. Under Korean private international law succession is governed by the law of the deceased’s nationality, with a limited choice of law by will. For a Korean national the forced share therefore generally applies whatever the form of the will. Cross-border estates need advice from a lawyer in each country concerned.' },
      ];
    },
    body: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil;
      return `
<h2>Forced heirship in Korea: the formula</h2>
<p>Forced share = (assets at death + gifts added back − debts) × my statutory share × the reserved fraction. Whatever I have already received (inheritance, bequest, lifetime gifts) is deducted; the rest is the shortfall I can claim.</p>
<h2>The forced share by family</h2>
<p>For an estate of ${h.man(X.assets)} with ${h.man(X.debts)} of debt and no gifts added back.</p>
${h.table(['Heirs', 'Claimant', 'Statutory share', 'Forced share (of the whole)', 'Amount'], cas(h), h.src('mb1112'), ['l', 'l', 'r', 'r', 'r'])}
<p>Heirs of the same rank share equally and the spouse takes one and a half times the share of a child or parent. When there are children, parents are not heirs and have no forced share.</p>
<h2>Which gifts are added back</h2>
<ul>
<li>Any gift made in the year before death, whoever received it.</li>
<li>Earlier gifts where giver and recipient both knew the gift would harm a reserved heir.</li>
<li>Gifts to co-heirs (special benefits), which the courts add back whatever their date. Under the Civil Act as amended on 17 March 2026, a gift made to reward special care of the deceased or a special contribution to the estate is left out to the extent of that contribution; the rule applies to successions opened from 25 April 2024, and the court decides the extent.</li>
</ul>
<p>A gifted asset is valued at the opening of the succession, not at the date of the gift: property received long ago counts at its risen value.</p>
<h2>Two time limits</h2>
<p>The claim is lost after the earlier of ${V.forcedKnowYears} year from knowledge and ${V.forcedMaxYears} years from the death. One year is short: it can pass while the family prepares the inheritance tax return, due ${h.P.sj.inheritMonths} months after the end of the month of death. Write down the day you learn what the will says.</p>
<h2>How to claim</h2>
<p>Ask the recipient of the gift or bequest for restitution; if no agreement is reached, bring a claim before the civil district court, not the family court. The disputes turn on valuation, the gifts to add back and what each heir already received. Money obtained counts as inherited and so affects ${h.a('sangsokse', 'inheritance tax')}.</p>
<h2>What changed in 2024 and 2026</h2>
<p>Following the Constitutional Court’s decision of 25 April 2024, siblings lost their forced share from that day (the provision was deleted on 20 September 2024). A court declaration that an heir has forfeited inheritance rights has been available since 1 January 2026, and the amendment of 17 March 2026 provides for restitution in value, with interest. This page follows the version in force since ${h.date(h.P.sources.mb1112.published!)}, as read on ${h.date(h.P.retrieved_at)}. If the estate holds more debts than assets, look at ${h.a('sangsok-pogi', 'renunciation')} first.</p>`;
    },
  },
});
