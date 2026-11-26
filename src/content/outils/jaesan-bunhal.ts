import { defineGuide, type Helpers } from '../../lib/guide-types';

const parPart = (h: Helpers) => { const X = h.P.exemple.valeurs; return [30, 40, 50, 60, 70].map((p) => { const m = h.M.division(X.bunhalAssets, X.bunhalDebts, p); return [`${p}%`, h.man(m), h.man(X.bunhalAssets - X.bunhalDebts - m)]; }); };

export default defineGuide({
  id: 'jaesan-bunhal', group: 'ihon', order: 2, mini: 'jaesan-bunhal',
  related: ['hyeobui-ihon', 'wijaryo', 'yangyukbi'],
  sources: ['mb839', 'mb843'],
  ko: {
    slug: 'jaesan-bunhal', nav: '재산분할 계산기', card: '이혼할 때 기여도에 따라 나눌 재산',
    title: '재산분할 계산기 2026: 이혼 시 내 몫과 청구 기한',
    description: '재산분할 계산기 2026: 혼인 중 모은 재산과 빚, 기여도를 넣으면 이혼할 때 받을 몫과 청구할 수 있는 마지막 날(이혼 후 2년)을 계산합니다.',
    h1: '재산분할 계산기 2026: 이혼하면 얼마를 받을 수 있을까',
    intro: '재산분할 계산기에 부부가 함께 모은 재산과 빚, 내 기여도를 넣어 보세요. 법에 정해진 비율은 없으므로 기여도를 바꿔 가며 금액을 비교할 수 있습니다.',
    resume: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil; const m = h.M.division(X.bunhalAssets, X.bunhalDebts, 50);
      return `재산분할은 부부가 혼인 중 함께 이룬 재산을 이혼하면서 나누는 것입니다. 민법은 협의가 안 되면 가정법원이 당사자 쌍방의 협력으로 이룩한 재산의 액수와 그 밖의 사정을 참작해 분할의 액수와 방법을 정한다고만 규정합니다. 몇 대 몇이라는 법정 비율은 없습니다. 실무에서는 나눌 재산을 확정하고, 빚을 빼고, 각자의 기여도를 정한 뒤, 이미 자기 명의로 가진 재산과의 차액을 주고받습니다. 명의가 누구 앞으로 되어 있는지는 결정적이지 않고, 전업주부의 가사와 육아도 기여로 인정됩니다. 예를 들어 혼인 중 모은 재산이 ${h.man(X.bunhalAssets)}, 함께 진 빚이 ${h.man(X.bunhalDebts)}이고 기여도를 50%로 보면 내 몫은 ${h.man(m)}입니다. 재산분할청구권은 이혼한 날부터 ${V.divisionYears}년이 지나면 사라집니다. 협의이혼이면 이혼신고일, 재판상 이혼이면 판결 확정일부터 셉니다. 위자료는 혼인 파탄의 책임에 대한 배상으로 재산분할과 따로 정합니다.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: '전업주부도 재산의 절반을 받을 수 있나요?', a: '기여도는 법원이 혼인 기간, 재산을 만든 경위, 가사와 육아의 분담, 소득 등을 보고 정합니다. 가사노동과 육아도 재산 형성에 대한 기여로 인정되며, 혼인 기간이 길수록 절반에 가깝게 인정되는 경향이 있습니다. 다만 정해진 비율은 없고 사건마다 다릅니다. 계산기에서 기여도를 바꿔 가며 금액의 범위를 가늠해 보십시오.' },
        { q: '결혼 전부터 가진 재산도 나누나요?', a: '혼인 전부터 가진 재산과 혼인 중 상속·증여로 받은 재산은 특유재산이라 원칙적으로 분할 대상이 아닙니다. 그러나 상대방이 그 재산을 유지하거나 늘리는 데 협력했다면 분할 대상에 포함될 수 있습니다. 오래 함께 살며 대출을 같이 갚은 집이 대표적입니다. 어느 쪽에 해당하는지는 증빙으로 다툽니다.' },
        { q: '퇴직금과 연금도 재산분할 대상인가요?', a: '이미 받은 퇴직금은 물론, 아직 재직 중이라도 이혼 시점에 퇴직하면 받을 수 있는 퇴직급여 상당액이 분할 대상이 됩니다. 국민연금은 혼인 기간이 5년 이상이면 요건을 갖추었을 때 분할연금을 공단에 직접 청구할 수 있습니다. 공무원·군인·사학연금도 비슷한 제도가 있습니다. 연금 분할은 제도마다 청구 요건과 기한이 다르니 해당 공단에 미리 확인하십시오.' },
        { q: '재산분할로 받은 재산에 세금이 붙나요?', a: `재산분할은 원래 자기 몫을 찾아가는 것으로 보아 증여세를 매기지 않고, 부동산을 넘겨줘도 양도로 보지 않는 것이 과세 실무입니다. 반면 위자료로 부동산을 주면 준 사람에게 양도소득세가 나올 수 있습니다. 받은 쪽은 부동산 취득세를 냅니다. 이혼 후 ${V.divisionYears}년 안에 청구해야 한다는 기한도 함께 챙기십시오.` },
      ];
    },
    body: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil;
      return `
<h2>재산분할 계산기의 계산 방법</h2>
<ol>
<li><strong>나눌 재산</strong>: 두 사람 명의의 재산을 모두 더합니다. 집, 전세보증금, 예금, 주식, 자동차, 보험 해약환급금, 퇴직급여 예상액이 들어갑니다.</li>
<li><strong>빚</strong>: 함께 살기 위해 진 빚(주택담보대출, 전세대출, 생활비 대출)을 뺍니다. 한쪽이 도박이나 개인적 용도로 진 빚은 빼지 않습니다.</li>
<li><strong>기여도</strong>: 순재산에 내 기여도를 곱합니다.</li>
<li><strong>정산</strong>: 내 몫에서 이미 내 명의로 가진 순재산을 뺀 차액을 상대방에게서 받거나 줍니다.</li>
</ol>
<h2>기여도에 따른 금액</h2>
<p>재산 ${h.man(X.bunhalAssets)}, 빚 ${h.man(X.bunhalDebts)}, 순재산 ${h.man(X.bunhalAssets - X.bunhalDebts)}인 부부의 예입니다.</p>
${h.table(['내 기여도', '내 몫', '상대방 몫'], parPart(h), undefined, ['l', 'r', 'r'])}
<p>기여도 10%포인트의 차이가 이 예에서는 ${h.man((X.bunhalAssets - X.bunhalDebts) * 0.1)}입니다. 그래서 소송에서는 재산 목록만큼이나 기여도를 뒷받침하는 자료(소득 내역, 대출 상환 기록, 가사·육아 분담)가 중요합니다.</p>
<h2>재산은 언제를 기준으로 정하나</h2>
<p>재판상 이혼에서는 사실심 변론이 끝나는 날을 기준으로 재산의 범위와 가액을 정하는 것이 원칙입니다. 다만 별거로 혼인이 사실상 끝난 뒤에 한쪽이 혼자 모은 재산은 빼기도 합니다. 협의이혼에서는 두 사람이 합의한 시점과 금액이 기준입니다. 상대방이 재산을 숨긴다고 의심되면 법원에 재산명시와 재산조회를 신청할 수 있습니다.</p>
<h2>청구 기한 2년</h2>
<p>재산분할청구권은 이혼한 날부터 ${V.divisionYears}년이 지나면 소멸합니다. 이 기간은 멈추거나 다시 시작되지 않는 기간으로 봅니다. 협의이혼을 먼저 하고 재산 문제를 나중으로 미뤘다면 이혼신고일을 적어 두고 ${V.divisionYears}년 안에 가정법원에 청구하십시오. 합의가 되었다면 공증을 받거나 조정조서로 남겨야 나중에 집행할 수 있습니다.</p>
<h2>위자료, 양육비와의 구별</h2>
<p>재산분할은 누구 잘못으로 이혼하는지와 상관없이 청구할 수 있습니다. 혼인을 깨뜨린 책임에 대한 배상은 ${h.a('wijaryo', '위자료')}로, 자녀를 키우는 비용은 ${h.a('yangyukbi', '양육비')}로 따로 정합니다. 절차와 날짜는 ${h.a('hyeobui-ihon', '협의이혼 절차')}에서 확인하십시오. 이 페이지는 ${h.date(h.P.sources.mb839.published!)} 시행 민법을 ${h.date(h.P.retrieved_at)}에 확인해 썼습니다.</p>`;
    },
  },
  en: {
    slug: 'property-division', nav: 'Property division calculator', card: 'What a spouse can receive on divorce, by contribution',
    title: 'Divorce property division Korea 2026: share calculator',
    description: 'Divorce property division in Korea 2026: enter marital assets, debts and your contribution to see your share and the last day to claim, two years after divorce.',
    h1: 'Divorce property division in Korea 2026: how much could I receive?',
    intro: 'Divorce property division in Korea shares what the couple built up during the marriage. Enter the assets, the debts and a contribution rate; the law sets none, so try several to compare.',
    resume: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil; const m = h.M.division(X.bunhalAssets, X.bunhalDebts, 50);
      return `Property division on divorce in Korea shares the wealth a couple built up together during the marriage. The Civil Act says only that, failing agreement, the family court fixes the amount and method “taking into account the amount of property acquired through the cooperation of both parties and other circumstances”: it sets no ratio. In practice the assets to divide are listed, joint debts are deducted, a contribution rate is set for each spouse, and the difference between each share and what each already holds is paid across. Whose name an asset is in is not decisive, and housework and child-raising count as contributions. For a couple with ${h.man(X.bunhalAssets)} built up during the marriage and ${h.man(X.bunhalDebts)} of joint debt, a 50% contribution gives a share of ${h.man(m)}. The right to claim lapses ${V.divisionYears} years after the divorce, counted from the report of a divorce by agreement or from the day a judgment becomes final. Damages for the breakdown of the marriage are a separate matter.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: 'Does a stay-at-home spouse get half?', a: 'The court sets the contribution from the length of the marriage, how the assets were built, who did the housework and child-raising, and each spouse’s income. Housework and childcare count as contributions, and long marriages tend toward an even split, but there is no fixed ratio and outcomes vary. Use the calculator with several rates to see the range.' },
        { q: 'Are assets owned before the marriage divided?', a: 'Assets owned before the marriage, inherited or received as gifts are separate property and in principle stay out of the division. They can be included when the other spouse helped to keep or increase them, a home whose mortgage both repaid over many years being the usual example. The point is argued on evidence.' },
        { q: 'Are severance pay and pensions included?', a: 'Yes. Severance already paid is included, and so is the amount a spouse still in work would receive on leaving at the time of the divorce. For the National Pension, a former spouse married for at least five years of contributions can claim a split pension from the pension service directly once the conditions are met.' },
        { q: 'Is tax due on what I receive?', a: `Property division is treated as recovering one’s own share, so no gift tax is charged and transferring real estate under it is not treated as a sale. Real estate handed over as damages is different and can trigger capital gains tax for the giver. The recipient pays acquisition tax on real estate. Keep the ${V.divisionYears}-year time limit in mind as well.` },
      ];
    },
    body: (h) => {
      const X = h.P.exemple.valeurs; const V = h.P.civil;
      return `
<h2>Divorce property division in Korea: the method</h2>
<ol>
<li><strong>Assets to divide</strong>: everything in either name, added together: home, rental deposit, savings, shares, car, insurance surrender value, expected severance pay.</li>
<li><strong>Debts</strong>: debts taken on for the household (mortgage, deposit loan, living costs) are deducted; gambling or purely personal debts are not.</li>
<li><strong>Contribution</strong>: net assets × my contribution rate.</li>
<li><strong>Settlement</strong>: my share less the net assets already in my name is what I receive from, or pay to, the other spouse.</li>
</ol>
<h2>The share at different contribution rates</h2>
<p>A couple with ${h.man(X.bunhalAssets)} of assets, ${h.man(X.bunhalDebts)} of debt and ${h.man(X.bunhalAssets - X.bunhalDebts)} net.</p>
${h.table(['My contribution', 'My share', 'Other spouse’s share'], parPart(h), undefined, ['l', 'r', 'r'])}
<p>Ten points of contribution are worth ${h.man((X.bunhalAssets - X.bunhalDebts) * 0.1)} here, which is why evidence of contribution (income records, loan repayments, the division of housework and childcare) matters as much as the list of assets.</p>
<h2>The date at which assets are fixed</h2>
<p>In a contested divorce the assets and their values are fixed, in principle, at the close of oral argument in the fact-finding court; assets one spouse built up alone after a separation that ended the marriage in fact may be left out. In a divorce by agreement, the date and amounts are those the spouses agree. If hidden assets are suspected, the court can order disclosure and run an asset inquiry.</p>
<h2>The two-year limit</h2>
<p>The claim lapses ${V.divisionYears} years after the divorce, a period that is not suspended or restarted. If the divorce was registered first and money left for later, note the date of the report and file with the family court within ${V.divisionYears} years. An agreement should be notarised or recorded in a conciliation record so that it can be enforced.</p>
<h2>Not the same as damages or child support</h2>
<p>Division can be claimed whoever caused the divorce. Compensation for the fault that ended the marriage is ${h.a('wijaryo', 'damages')}, and the cost of raising children is ${h.a('yangyukbi', 'child support')}. Steps and dates are on the ${h.a('hyeobui-ihon', 'uncontested divorce')} page. This page follows the Civil Act in force since ${h.date(h.P.sources.mb839.published!)}, as read on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
