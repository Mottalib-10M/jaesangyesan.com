import { defineGuide, type Helpers } from '../../lib/guide-types';

const p0 = (h: Helpers, x: number) => h.pct(x, 0);
const parMontant = (h: Helpers) => [0.5, 1, 1.5, 2, 3, 5, 10].map((eok) => {
  const a = eok * 1e8; const g = h.M.gift({ rel: 'ascAdult', amount: a }); const m = h.M.gift({ rel: 'ascAdult', amount: a, marriage: h.P.sj.gift.marriage });
  return [h.man(a), h.man(g.base), h.man(g.due), h.man(m.due)];
});

export default defineGuide({
  id: 'jeungyeose', group: 'se', order: 2, mini: 'jeungyeose',
  related: ['jeungyeose-yul', 'sangsokse', 'chwideukse', 'yuryubun'],
  sources: ['sj47', 'sj53', 'sj26', 'sj27', 'sj67', 'sj69'],
  ko: {
    slug: 'jeungyeose', nav: '증여세 계산기', card: '누구에게서 얼마를 받는지로 낼 증여세와 신고기한',
    title: '증여세 계산기 2026: 공제 한도·10년 합산·세액',
    description: '증여세 계산기 2026: 주는 사람과의 관계와 금액을 넣으면 증여재산공제, 10년 합산, 혼인·출산 공제를 반영해 낼 세금과 신고기한을 계산합니다.',
    h1: '증여세 계산기 2026: 이 돈을 받으면 세금이 얼마일까',
    intro: '증여세 계산기에 누구에게서 얼마를 받는지 넣어 보세요. 공제를 빼고 남는 금액에 붙는 세금과 신고 마지막 날을 바로 보여 드립니다.',
    resume: (h) => {
      const S = h.P.sj; const G = S.gift; const X = h.P.exemple.valeurs; const g = h.M.gift({ rel: 'ascAdult', amount: X.gift });
      return `증여세는 재산을 받은 사람이 냅니다. 받은 금액에서 주는 사람과의 관계에 따라 정해진 금액을 빼고, 남은 금액에 ${p0(h, S.bareme[0].rate)}~${p0(h, S.bareme[4].rate)} 세율을 적용합니다. 공제는 ${G.aggregateYears}년 동안 합쳐서 배우자에게서 ${h.man(G.spouse)}, 부모나 조부모에게서 성인은 ${h.man(G.ascAdult)}·미성년자는 ${h.man(G.ascMinor)}, 자녀에게서 ${h.man(G.desc)}, 그 밖의 친족에게서 ${h.man(G.otherKin)}입니다. 혼인신고 전후 ${G.marriageYears}년이나 자녀 출생·입양 후 ${G.marriageYears}년 안에 부모에게서 받으면 ${h.man(G.marriage)}을 더 뺍니다. 같은 사람에게서 ${G.aggregateYears}년 안에 받은 증여는 모두 합쳐 계산하며, 아버지와 어머니는 같은 사람으로 봅니다. 예를 들어 성인 자녀가 부모에게서 ${h.man(X.gift)}을 받으면 과세표준은 ${h.man(g.base)}, 기한 안에 신고할 때 낼 세금은 ${h.man(g.due)}입니다. 신고와 납부는 받은 달의 말일부터 ${S.giftMonths}개월 안에 받은 사람의 주소지 세무서에 합니다.`;
    },
    faqs: (h) => {
      const S = h.P.sj; const G = S.gift;
      return [
        { q: '부모님께 5천만 원을 받으면 신고해야 하나요?', a: `성인 자녀가 ${G.aggregateYears}년 동안 부모에게서 받은 금액을 모두 합쳐 ${h.man(G.ascAdult)} 이하면 낼 세금은 없습니다. 그래도 신고해 두면 나중에 집을 살 때 자금 출처를 설명하기 쉽고, 다음 증여 때 합산 기준이 분명해집니다. 세금이 없는 증여는 신고하지 않아도 가산세가 붙지 않습니다. 신고는 홈택스에서 직접 할 수 있습니다.` },
        { q: '아버지와 어머니에게 각각 받으면 공제도 두 번인가요?', a: `아닙니다. 공제는 받는 사람 기준으로 직계존속 전체에서 ${G.aggregateYears}년 동안 ${h.man(G.ascAdult)}입니다. 아버지에게 ${h.man(G.ascAdult)}, 어머니에게 ${h.man(G.ascAdult)}을 받으면 합쳐서 한 번만 빼고, 세율도 두 금액을 합쳐서 적용합니다. 조부모에게 받은 것도 같은 공제 안에서 계산합니다. 주는 사람을 나눠도 공제가 늘지 않는 이유입니다.` },
        { q: '혼인·출산 공제는 누가 쓸 수 있나요?', a: `부모나 조부모에게서 받는 사람이 혼인신고일 전후 ${G.marriageYears}년 안에, 또는 자녀 출생일이나 입양신고일부터 ${G.marriageYears}년 안에 받으면 기본 공제 ${h.man(G.ascAdult)}에 더해 ${h.man(G.marriage)}을 뺍니다. 혼인과 출산을 합쳐 한도는 ${h.man(G.marriage)}입니다. 부부가 양가에서 각각 받으면 한 사람당 따로 계산합니다. 혼인 전에 공제를 받고 증여일부터 2년 안에 혼인하지 않으면 수정신고를 해야 합니다.` },
        { q: '증여받은 뒤 10년 안에 부모님이 돌아가시면요?', a: `상속인이 사망 전 ${S.giftBackHeirYears}년 안에 받은 증여는 상속세 과세가액에 다시 더해집니다. 그때 낸 증여세는 상속세에서 빼 주므로 이중으로 내지는 않지만, 상속재산과 합쳐져 더 높은 세율 구간에 들어갈 수 있습니다. 증여 당시의 가액으로 더해진다는 점은 값이 오른 재산에는 유리합니다. 상속세 신고 때 빠뜨리지 않도록 증여 내역을 기록해 두십시오.` },
      ];
    },
    body: (h) => {
      const S = h.P.sj; const G = S.gift;
      return `
<h2>증여세 계산기가 빼는 공제</h2>
${h.table(['주는 사람', `${G.aggregateYears}년간 공제`, '비고'], [
  ['배우자', h.man(G.spouse), '법률혼 배우자'],
  ['부모·조부모 (받는 사람이 성인)', h.man(G.ascAdult), `혼인·출산 때 ${h.man(G.marriage)} 추가`],
  ['부모·조부모 (받는 사람이 미성년자)', h.man(G.ascMinor), ''],
  ['자녀·손자녀', h.man(G.desc), '자녀가 부모에게 줄 때'],
  ['그 밖의 친족', h.man(G.otherKin), '4촌 이내 혈족, 3촌 이내 인척'],
  ['친족이 아닌 사람', h.man(0), '공제 없음'],
], h.src('sj53'))}
<p>공제는 한 번 받을 때마다가 아니라 ${G.aggregateYears}년 동안의 합계에 적용됩니다. 5년 전에 ${h.man(G.ascAdult)}을 받아 공제를 다 썼다면 이번에 받는 돈은 전부 과세됩니다.</p>
<h2>부모에게서 받을 때 금액별 증여세</h2>
<p>성인 자녀가 부모에게서 처음 받는 경우이며, 기한 내 신고 세액공제 ${p0(h, S.filingCredit)}를 반영했습니다.</p>
${h.table(['받는 금액', '과세표준', '낼 증여세', '혼인·출산 공제를 쓰면'], parMontant(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>10년 합산은 이렇게 계산합니다</h2>
<p>같은 사람에게서 ${G.aggregateYears}년 안에 받은 증여가 합쳐서 ${h.man(G.aggregateMin)} 이상이면 이번 증여에 더해 세율을 매깁니다. 그리고 앞서 낸 증여세를 뺍니다. 계산기에서 '같은 사람에게서 지난 10년 동안 받은 금액'에 넣으면 이 계산을 합니다. 나눠서 받아도 ${G.aggregateYears}년 안이면 세금 합계는 한 번에 받을 때와 같습니다. ${G.aggregateYears}년 넘게 간격을 두면 달라지는데, 그 차이는 ${h.a('jeungyeose-yul', '증여세율 비교')}에서 볼 수 있습니다.</p>
<h2>조부모가 손자녀에게 줄 때</h2>
<p>자녀를 건너뛰고 손자녀에게 주면 세액에 ${p0(h, S.skip.rate)}를 더합니다. 받는 손자녀가 미성년자이고 증여재산이 ${h.man(S.skip.bigOver)}을 넘으면 ${p0(h, S.skip.rateMinorBig)}입니다. 자녀가 먼저 사망해 손자녀가 그 자리를 이어받은 경우에는 더하지 않습니다.</p>
<h2>부동산을 증여받을 때 더 드는 돈</h2>
<p>집이나 땅을 받으면 증여세와 별도로 ${h.a('chwideukse', '취득세')}를 냅니다. 증여로 받는 부동산의 취득세율은 ${h.pct(h.P.acq.gift, 1)}이고, 대출이나 전세보증금을 함께 넘겨받으면 그 부분은 주는 사람이 판 것으로 보아 양도소득세가 따로 계산됩니다. 이 계산기는 현금처럼 금액이 분명한 증여를 기준으로 합니다.</p>
<h2>신고기한</h2>
<p>받은 달의 말일부터 ${S.giftMonths}개월 안에 신고하고 냅니다. 11월 중에 받았다면 이듬해 2월 말일까지입니다. 기한 안에 신고하면 세액의 ${p0(h, S.filingCredit)}를 빼 줍니다. 이 페이지의 공제와 세율은 ${h.date(h.P.retrieved_at)}에 확인한 시행 중인 조문 기준입니다.</p>`;
    },
  },
  en: {
    slug: 'gift-tax', nav: 'Gift tax calculator', card: 'Tax due and deadline from who gives and how much',
    title: 'Gift tax Korea 2026: calculator, exemptions, 10-year rule',
    description: 'Gift tax in Korea 2026: choose who gives and how much to apply the exemption, the ten-year aggregation and the marriage deduction, then see tax and deadline.',
    h1: 'Gift tax in Korea 2026: is this gift taxed, and how much?',
    intro: 'Gift tax in Korea is paid by the person who receives. Choose who is giving and the amount to see the exemption, the tax and the last day to file.',
    resume: (h) => {
      const S = h.P.sj; const G = S.gift; const X = h.P.exemple.valeurs; const g = h.M.gift({ rel: 'ascAdult', amount: X.gift });
      return `In Korea the recipient of a gift pays the tax. A fixed amount, set by the relationship with the giver, is taken off what was received, and the rest is taxed at ${p0(h, S.bareme[0].rate)} to ${p0(h, S.bareme[4].rate)}. Over any ${G.aggregateYears} years the exemptions are ${h.man(G.spouse)} from a spouse, ${h.man(G.ascAdult)} from parents or grandparents to an adult (${h.man(G.ascMinor)} to a minor), ${h.man(G.desc)} from a child and ${h.man(G.otherKin)} from other relatives. A further ${h.man(G.marriage)} comes off a gift from parents received within ${G.marriageYears} years of a marriage or of a child’s birth or adoption. Gifts from the same person within ${G.aggregateYears} years are added together, and a father and mother count as one giver. An adult child who receives ${h.man(X.gift)} from a parent has a tax base of ${h.man(g.base)} and owes ${h.man(g.due)} when filing on time. The return and payment are due within ${S.giftMonths} months of the end of the month of the gift, at the tax office of the recipient’s address.`;
    },
    faqs: (h) => {
      const S = h.P.sj; const G = S.gift;
      return [
        { q: 'Do I have to declare a gift within the exemption?', a: `If everything an adult child has received from parents over ${G.aggregateYears} years stays within ${h.man(G.ascAdult)}, no tax is due and no penalty applies for not filing. Filing anyway leaves a record that helps explain the source of funds when a home is bought later, and fixes the starting point for adding up future gifts.` },
        { q: 'Is the exemption doubled when both parents give?', a: `No. The exemption belongs to the recipient and covers all ascendants together: ${h.man(G.ascAdult)} per ${G.aggregateYears} years for an adult. A gift from the father and another from the mother are added up, deducted once and taxed as one amount. Gifts from grandparents fall within the same exemption.` },
        { q: 'Who can use the marriage or childbirth deduction?', a: `A person who receives from parents or grandparents within ${G.marriageYears} years before or after registering a marriage, or within ${G.marriageYears} years of a child’s birth or adoption, deducts ${h.man(G.marriage)} on top of the ordinary ${h.man(G.ascAdult)}. The ceiling of ${h.man(G.marriage)} covers marriage and childbirth together. Each spouse counts separately for gifts from his or her own family.` },
        { q: 'Does a foreign resident pay Korean gift tax?', a: 'A recipient resident in Korea is taxed on gifts received anywhere; a non-resident is taxed on assets located in Korea. The relationship exemptions on this page are those of a resident recipient, and tax treaties or foreign tax paid can change the result. Check the residence rules with the National Tax Service before relying on this estimate.' },
      ];
    },
    body: (h) => {
      const S = h.P.sj; const G = S.gift;
      return `
<h2>Gift tax in Korea: the exemptions by relationship</h2>
${h.table(['Giver', `Exemption per ${G.aggregateYears} years`, 'Note'], [
  ['Spouse', h.man(G.spouse), 'Legally married'],
  ['Parent or grandparent (adult recipient)', h.man(G.ascAdult), `Plus ${h.man(G.marriage)} on marriage or childbirth`],
  ['Parent or grandparent (minor recipient)', h.man(G.ascMinor), ''],
  ['Child or grandchild', h.man(G.desc), 'A child giving to a parent'],
  ['Other relatives', h.man(G.otherKin), 'Blood relatives to the 4th degree, in-laws to the 3rd'],
  ['Unrelated person', h.man(0), 'No exemption'],
], h.src('sj53'))}
<p>The exemption applies to the total over ${G.aggregateYears} years, not to each gift. If ${h.man(G.ascAdult)} was received five years ago and used up the exemption, a new gift is taxed in full.</p>
<h2>Tax by amount, from a parent to an adult child</h2>
<p>First gift from the parents, with the ${p0(h, S.filingCredit)} credit for filing on time.</p>
${h.table(['Amount received', 'Tax base', 'Gift tax due', 'With the marriage or childbirth deduction'], parMontant(h), undefined, ['l', 'r', 'r', 'r'])}
<h2>How the ten-year aggregation works</h2>
<p>When gifts from the same person within ${G.aggregateYears} years reach ${h.man(G.aggregateMin)} in total, they are added to the new gift before the rate is applied, and the tax already paid is credited. Enter the earlier amount in the calculator to run this. Splitting a gift within ${G.aggregateYears} years therefore changes nothing; leaving more than ${G.aggregateYears} years between gifts does, as the ${h.a('jeungyeose-yul', 'gift tax rate comparison')} shows.</p>
<h2>From a grandparent to a grandchild</h2>
<p>Skipping a generation adds ${p0(h, S.skip.rate)} to the tax, or ${p0(h, S.skip.rateMinorBig)} when the grandchild is a minor and the gift exceeds ${h.man(S.skip.bigOver)}. No surcharge applies when the grandchild stands in for a parent who has died.</p>
<h2>Extra costs when the gift is real estate</h2>
<p>A home or land received as a gift also bears ${h.a('chwideukse', 'acquisition tax')}, at ${h.pct(h.P.acq.gift, 1)} for a gift. If a mortgage or a tenant’s deposit passes with the property, that part is treated as a sale by the giver and capital gains tax is computed on it. This calculator assumes a gift with a clear value, such as cash.</p>
<h2>Deadline</h2>
<p>File and pay within ${S.giftMonths} months of the end of the month of the gift: a gift received in November is declared by the end of February. Filing on time takes ${p0(h, S.filingCredit)} off the tax. Exemptions and rates on this page are those in force as read on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
