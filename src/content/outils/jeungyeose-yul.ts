import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const compare = (h: Helpers) => [1, 2, 3, 5, 10, 20].map((eok) => { const t = eok * 1e8; const a = h.M.giftSplit(t, 2, 'ascAdult'); const b = h.M.giftSplit(t, 3, 'ascAdult'); return [h.man(t), `${h.man(a.one.due)} (${p0(h, a.one.rate)})`, h.man(a.totalSplit), h.man(b.totalSplit)]; });

export default defineGuide({
  id: 'jeungyeose-yul', group: 'se', order: 4, mini: 'jeungyeose-yul',
  related: ['jeungyeose', 'sangsokse-yul', 'sangsokse'],
  sources: ['sj26', 'sj47', 'sj53', 'sj13'],
  ko: {
    slug: 'jeungyeose-yul', nav: '증여세율 비교', card: '한 번에 줄 때와 10년마다 나눠 줄 때의 세금',
    title: '증여세율 2026: 한 번에 줄까, 10년마다 나눌까',
    description: '증여세율 2026: 주려는 금액을 넣으면 한 번에 줄 때와 10년 간격으로 나눠 줄 때의 세금, 적용 구간 세율, 줄어드는 금액을 나란히 비교합니다.',
    h1: '증여세율 2026: 한 번에 주는 것과 나눠 주는 것의 차이',
    intro: '증여세율은 10년 동안 받은 금액을 합쳐서 정해집니다. 주려는 금액과 횟수를 넣으면 한 번에 줄 때와 10년마다 나눠 줄 때의 세금을 비교해 드립니다.',
    resume: (h) => {
      const S = h.P.sj; const G = S.gift; const X = h.P.exemple.valeurs; const r = h.M.giftSplit(X.splitTotal, 2, 'ascAdult');
      return `증여세율은 상속세와 같은 다섯 구간(${p0(h, S.bareme[0].rate)}~${p0(h, S.bareme[4].rate)})이며, 같은 사람에게서 ${G.aggregateYears}년 안에 받은 금액을 모두 합친 과세표준에 적용됩니다. 그래서 1년 간격으로 나눠 받아도 세금은 줄지 않습니다. 달라지는 것은 간격이 ${G.aggregateYears}년을 넘을 때입니다. 그때는 공제(성인 자녀 ${h.man(G.ascAdult)})를 다시 쓰고 세율도 가장 낮은 구간부터 다시 시작합니다. 예를 들어 부모가 성인 자녀에게 ${h.man(X.splitTotal)}을 한 번에 주면 과세표준 ${h.man(r.one.base)}에 ${p0(h, r.one.rate)} 구간이 적용되어 세금은 ${h.man(r.one.due)}입니다. 절반씩 ${G.aggregateYears}년 넘는 간격으로 두 번 주면 한 번에 ${h.man(r.each.due)}, 합쳐서 ${h.man(r.totalSplit)}으로 ${h.man(r.saving)}이 줄어듭니다. 다만 주는 사람이 증여 후 ${S.giftBackHeirYears}년 안에 사망하면 그 증여는 상속세 계산에 다시 들어가므로, 나눠 주는 계획은 일찍 시작할수록 효과가 있습니다.`;
    },
    faqs: (h) => {
      const S = h.P.sj; const G = S.gift;
      return [
        { q: '매년 조금씩 나눠 주면 증여세가 줄어드나요?', a: `${G.aggregateYears}년 안에서는 줄지 않습니다. 같은 사람에게서 ${G.aggregateYears}년 동안 받은 금액이 ${h.man(G.aggregateMin)} 이상이면 모두 합쳐 세율을 매기고, 먼저 낸 세금만 빼 주기 때문입니다. 해마다 1천만 원씩 10년 주는 것과 1억 원을 한 번에 주는 것의 세금은 같습니다. 신고를 여러 번 해야 할 뿐입니다. 세금을 줄이려면 금액을 쪼개는 것이 아니라 간격을 늘려야 합니다.` },
        { q: '부모가 각각 주면 세율이 따로 적용되나요?', a: '아버지와 어머니는 같은 증여자로 보아 합산합니다. 반면 조부모와 부모는 서로 다른 증여자여서 세율은 따로 적용됩니다. 다만 직계존속 공제는 받는 사람 기준으로 하나이므로, 조부모에게서 받을 때 공제를 썼다면 부모에게서 받을 때는 남은 한도만 뺄 수 있습니다. 조부모 증여에는 세대생략 할증도 붙습니다.' },
        { q: '증여와 상속 가운데 어느 쪽 세율이 낮은가요?', a: `세율표는 같습니다. 차이는 공제와 합산 방식입니다. 상속세는 일괄공제 ${h.man(S.lump)}과 배우자 공제 최소 ${h.man(S.spouseMin)}이 있어 재산이 그 안이면 상속이 유리합니다. 재산이 공제를 크게 넘으면 상속세는 전체에 누진세율이 붙으므로, 미리 나눠 주어 구간을 낮추는 효과가 생깁니다. 어느 쪽이 나은지는 재산 규모와 가족 구성을 넣어 직접 계산해 봐야 알 수 있습니다.` },
        { q: '10년은 언제부터 세나요?', a: `이번 증여일 전 ${G.aggregateYears}년 동안 같은 사람에게서 받은 증여를 합칩니다. 2016년 12월 1일에 받았다면 2026년 12월 2일 이후에 받는 증여부터는 합산되지 않습니다. 계약서를 쓴 날이 아니라 실제로 재산이 넘어온 날(부동산은 등기 접수일)이 기준이므로 날짜를 여유 있게 잡으십시오.` },
      ];
    },
    body: (h) => {
      const S = h.P.sj; const G = S.gift;
      return `
<h2>증여세율은 합산한 금액으로 정해집니다</h2>
<p>증여세는 받을 때마다 따로 계산하는 것처럼 보이지만, 세율을 정하는 기준은 ${G.aggregateYears}년 누적입니다. 이번에 받은 금액에 같은 사람에게서 ${G.aggregateYears}년 안에 받은 금액을 더하고, 공제를 뺀 뒤, 그 합계가 들어가는 구간의 세율을 적용합니다. 그리고 앞선 증여 때 낸 세금을 뺍니다.</p>
<h2>한 번에 줄 때와 나눠 줄 때 비교</h2>
<p>부모가 성인 자녀에게 주는 경우입니다. 나눠 줄 때는 각 증여 사이가 ${G.aggregateYears}년을 넘는다고 보았고, 기한 내 신고 세액공제를 반영했습니다.</p>
${h.table(['전체 금액', '한 번에 (구간 세율)', '2번에 나눠', '3번에 나눠'], compare(h), undefined, ['l', 'r', 'r', 'r'])}
<p>금액이 클수록 차이가 커집니다. 나누면 공제를 여러 번 쓰는 효과와 낮은 구간을 여러 번 쓰는 효과가 겹치기 때문입니다. 대신 3번에 나누면 다 주는 데 ${2 * G.aggregateYears}년 넘게 걸립니다.</p>
<h2>나눠 주기의 한계</h2>
<ul>
<li><strong>시간</strong>: 주는 사람이 증여 후 ${S.giftBackHeirYears}년 안에 사망하면 상속인에게 준 재산은 상속세 과세가액에 다시 더해집니다. 상속인이 아닌 사람(며느리, 사위, 손자녀)에게 준 것은 ${S.giftBackOtherYears}년입니다.</li>
<li><strong>값이 오르는 재산</strong>: 더해질 때는 증여 당시 가액으로 계산합니다. 값이 오를 재산을 먼저 주는 이유입니다.</li>
<li><strong>받는 사람을 늘리기</strong>: 합산은 '주는 사람–받는 사람' 쌍마다 따로입니다. 자녀와 그 배우자, 손자녀에게 나누면 각자 공제와 낮은 구간을 씁니다. 다만 손자녀는 세액에 ${p0(h, S.skip.rate)}가 더해집니다.</li>
</ul>
<h2>세율 구간</h2>
<p>구간과 누진공제액은 상속세와 같으며 ${h.a('sangsokse-yul', '상속세율')} 페이지의 표를 그대로 씁니다. 한 번의 증여에 대한 세금만 계산하려면 ${h.a('jeungyeose', '증여세 계산기')}가 더 자세합니다. 혼인·출산 공제(${h.man(G.marriage)})는 ${G.aggregateYears}년 공제와 별개여서 이 비교에는 넣지 않았습니다.</p>
<h2>시행 중인 법 기준</h2>
<p>공제 금액과 합산 기간은 ${h.date(h.P.retrieved_at)}에 확인한 조문 기준입니다. 공제를 늘리거나 합산 기간을 바꾸는 법안이 통과되면 위 비교도 달라집니다. 2026년 12월 22일 공포된 개정(법률 제22150호)은 공제 금액과 합산 기간을 바꾸지 않았습니다.</p>`;
    },
  },
  en: {
    slug: 'gift-tax-rates', nav: 'Gift tax rates compared', card: 'One gift or several gifts ten years apart',
    title: 'Gift tax rates Korea 2026: one gift or split over 10 years',
    description: 'Gift tax rates in Korea 2026: enter the total you plan to give and compare the tax and top bracket for one gift with two or three gifts made ten years apart.',
    h1: 'Gift tax rates in Korea 2026: give at once or every ten years?',
    intro: 'Gift tax rates in Korea are set by what one person gives another over ten years. Enter the total and the number of gifts to compare giving at once with giving every ten years.',
    resume: (h) => {
      const S = h.P.sj; const G = S.gift; const X = h.P.exemple.valeurs; const r = h.M.giftSplit(X.splitTotal, 2, 'ascAdult');
      return `Korean gift tax rates are the five inheritance brackets, ${p0(h, S.bareme[0].rate)} to ${p0(h, S.bareme[4].rate)}, applied to everything received from the same person within ${G.aggregateYears} years. Spreading gifts a year apart therefore saves nothing. The result changes only when more than ${G.aggregateYears} years separate two gifts: the exemption (${h.man(G.ascAdult)} for an adult child) is available again and the rate restarts from the lowest bracket. A parent who gives an adult child ${h.man(X.splitTotal)} at once creates a tax base of ${h.man(r.one.base)} in the ${p0(h, r.one.rate)} bracket and a tax of ${h.man(r.one.due)}. Two gifts of half that amount more than ${G.aggregateYears} years apart cost ${h.man(r.each.due)} each, ${h.man(r.totalSplit)} in all, a saving of ${h.man(r.saving)}. But if the giver dies within ${S.giftBackHeirYears} years of a gift, it is added back for inheritance tax, so a plan to split works only if it starts early.`;
    },
    faqs: (h) => {
      const S = h.P.sj; const G = S.gift;
      return [
        { q: 'Does giving a little every year reduce Korean gift tax?', a: `Not within ${G.aggregateYears} years. Once gifts from the same person reach ${h.man(G.aggregateMin)} over ${G.aggregateYears} years, they are added up and taxed as one amount, with credit for tax already paid. Ten yearly gifts of ₩10 million cost the same as one gift of ₩100 million; only the number of returns differs.` },
        { q: 'Are gifts from each parent taxed separately?', a: 'No: a father and a mother count as one giver and their gifts are added up. Grandparents and parents are different givers, so the rate applies separately to each, but the exemption for ascendants is a single one per recipient, and a gift from a grandparent also bears the generation-skipping surcharge.' },
        { q: 'Is it cheaper to give during life or to leave it at death?', a: `The schedule is identical; deductions and aggregation differ. Inheritance tax has a lump-sum deduction of ${h.man(S.lump)} and a spouse deduction of at least ${h.man(S.spouseMin)}, so an estate within those amounts is better left to inheritance. Well above them, the whole estate climbs the brackets at once, and earlier gifts spread it over lower brackets.` },
        { q: 'From when are the ten years counted?', a: `The gifts received from the same person in the ${G.aggregateYears} years before the new gift are added. A gift received on 1 December 2016 stops counting for gifts received from 2 December 2026. The date is when the asset actually passes, for real estate the day the registration is filed, not the day a contract is signed, so leave a margin.` },
      ];
    },
    body: (h) => {
      const S = h.P.sj; const G = S.gift;
      return `
<h2>Gift tax rates in Korea follow the ten-year total</h2>
<p>Each gift looks as if it were taxed alone, but the rate is set by the running total: the new gift plus what the same person gave in the previous ${G.aggregateYears} years, less the exemption. The bracket that total reaches gives the rate, and tax paid on the earlier gifts is credited.</p>
<h2>One gift against two or three</h2>
<p>From a parent to an adult child, with more than ${G.aggregateYears} years between gifts and the on-time filing credit included.</p>
${h.table(['Total', 'At once (bracket)', 'In two gifts', 'In three gifts'], compare(h), undefined, ['l', 'r', 'r', 'r'])}
<p>The larger the total, the wider the gap, because splitting reuses both the exemption and the low brackets. The price is time: three gifts take more than ${2 * G.aggregateYears} years.</p>
<h2>The limits of splitting</h2>
<ul>
<li><strong>Time</strong>: if the giver dies within ${S.giftBackHeirYears} years, a gift to an heir is added back to the taxable estate; for a non-heir (a child’s spouse, a grandchild) the period is ${S.giftBackOtherYears} years.</li>
<li><strong>Assets that rise in value</strong>: the add-back uses the value at the date of the gift, which is why appreciating assets are given first.</li>
<li><strong>More recipients</strong>: aggregation runs per giver and recipient. Giving to a child, the child’s spouse and grandchildren uses several exemptions and low brackets, though a grandchild’s tax carries a ${p0(h, S.skip.rate)} surcharge.</li>
</ul>
<h2>The brackets</h2>
<p>Brackets and progressive deductions are those of inheritance tax, set out on the ${h.a('sangsokse-yul', 'inheritance tax rates')} page. For the tax on a single gift, the ${h.a('jeungyeose', 'gift tax calculator')} has more detail. The marriage and childbirth deduction (${h.man(G.marriage)}) is separate from the ${G.aggregateYears}-year exemption and is left out of this comparison.</p>
<h2>Based on the law in force</h2>
<p>Exemptions and the aggregation period are those in force as read on ${h.date(h.P.retrieved_at)}. A bill raising the exemptions or changing the period would alter the comparison. The amendment promulgated on 22 December 2026 (Act No. 22150) changed neither.</p>`;
    },
  },
});
