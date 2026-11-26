import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => { const X = h.P.exemple.valeurs; const d = h.M.mkDate(X.y, X.m, X.d); return { d, t: h.M.tortDeadlines(d, h.M.mkDate(X.y - 1, 3, 10)) }; };

export default defineGuide({
  id: 'wijaryo', group: 'ihon', order: 4, mini: 'wijaryo',
  related: ['jaesan-bunhal', 'hyeobui-ihon', 'yangyukbi'],
  sources: ['mb843', 'mb766', 'mb839'],
  ko: {
    slug: 'wijaryo', nav: '이혼 위자료 기한', card: '위자료를 청구할 수 있는 마지막 날과 재산분할과의 차이',
    title: '위자료 2026: 이혼 위자료 청구 기한과 재산분할 차이',
    description: '위자료 2026: 이혼한 날이나 외도 사실을 안 날을 넣으면 위자료를 청구할 수 있는 마지막 날(3년·10년)을 계산하고, 재산분할과 어떻게 다른지 설명합니다.',
    h1: '위자료 2026: 이혼 위자료는 언제까지 청구할 수 있을까',
    intro: '이혼 위자료는 혼인을 깨뜨린 잘못으로 입은 정신적 고통에 대한 배상입니다. 날짜를 넣으면 위자료를 청구할 수 있는 마지막 날을 계산해 드립니다.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `위자료는 정신적 고통에 대한 손해배상입니다. 이 페이지는 이혼과 관련된 위자료만 다룹니다. 민법은 재판상 이혼에 따른 손해배상에 약혼 해제의 규정을 준용해, 잘못이 있는 배우자에게 재산상 손해와 함께 정신상 고통에 대한 배상을 청구할 수 있게 합니다. 배우자의 외도 상대방처럼 혼인을 깨뜨리는 데 가담한 제3자에게도 불법행위를 이유로 청구할 수 있습니다. 금액을 정한 법 조문이나 공식 기준표는 없고, 법원이 혼인 기간, 잘못의 내용과 정도, 나이와 재산 상태 등을 종합해 정합니다. 그래서 이 계산기는 금액 대신 기한을 계산합니다. 손해배상청구권은 손해와 가해자를 안 날부터 ${V.tortKnowYears}년, 불법행위가 있은 날부터 ${V.tortMaxYears}년이 지나면 시효로 사라집니다. 배우자에 대한 이혼 위자료는 손해가 이혼 시점에 확정된다는 대법원 판례(1993. 5. 27. 선고 92므143)에 따라 이혼이 성립한 날부터 ${V.tortKnowYears}년으로 계산했습니다. 예를 들어 ${h.date(e.d)}에 이혼했다면 ${h.date(e.t.known)}까지 청구해야 합니다. 재산분할은 잘못과 상관없이 혼인 중 모은 재산을 나누는 것이어서 위자료와 따로 청구하고 따로 계산합니다.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: '이혼 위자료는 보통 얼마인가요?', a: '법에 정해진 금액이나 공식 기준표가 없습니다. 법원이 혼인 기간, 파탄의 원인과 책임의 정도, 자녀 유무, 당사자의 나이·직업·재산을 종합해 정합니다. 인터넷에 떠도는 평균 금액은 공식 통계가 아니므로 이 사이트는 금액을 제시하지 않습니다. 재산이 많은 경우 실제로 오가는 큰돈은 위자료가 아니라 재산분할인 경우가 대부분입니다.' },
        { q: '협의이혼을 하면 위자료를 못 받나요?', a: `받을 수 있습니다. 협의이혼을 하면서 위자료를 합의하거나, 합의가 안 되면 이혼 뒤에 따로 소송으로 청구할 수 있습니다. 다만 이혼한 날부터 ${V.tortKnowYears}년이 지나면 시효가 완성되므로, 협의서에 위자료를 적어 두거나 기한 안에 청구해야 합니다. '서로 일체 청구하지 않는다'는 합의를 하면 나중에 청구하기 어렵습니다.` },
        { q: '잘못이 있는 배우자도 재산분할을 받나요?', a: '받습니다. 재산분할은 혼인 중 함께 모은 재산을 기여도에 따라 나누는 제도여서 혼인 파탄의 책임과 상관이 없습니다. 외도를 한 배우자도 자기 기여분을 청구할 수 있고, 상대방은 그와 별도로 위자료를 청구합니다. 법원이 재산분할 액수를 정할 때 위자료 성격을 일부 함께 고려하는 경우는 있습니다.' },
        { q: '외도 상대방에게 청구할 때 기한은 어떻게 되나요?', a: `외도 사실과 상대방이 누구인지를 안 날부터 ${V.tortKnowYears}년, 외도 행위가 있은 날부터 ${V.tortMaxYears}년 가운데 먼저 오는 날까지입니다. 이혼하지 않아도 청구할 수 있습니다. 다만 혼인이 이미 사실상 끝난 뒤에 시작된 관계는 불법행위가 되지 않는다는 것이 판례입니다. 증거를 모을 때 불법 녹음이나 위치추적은 처벌될 수 있습니다.` },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>위자료 청구 기한 정리</h2>
${h.table(['누구에게', '기간이 시작되는 날', '기간', `예`], [
  ['배우자 (이혼 위자료)', '이혼이 성립한 날 (신고일 또는 판결 확정일)', `${V.tortKnowYears}년`, `${h.date(e.d)} 이혼 → ${h.date(e.t.known)}`],
  ['외도 상대방', '외도 사실과 상대방을 안 날', `${V.tortKnowYears}년`, `${h.date(e.d)}에 앎 → ${h.date(e.t.known)}`],
  ['외도 상대방', '행위가 있은 날', `${V.tortMaxYears}년`, '둘 중 먼저 오는 날'],
], h.src('mb766'))}
<p>기간 안에 소송을 내거나 상대방이 채무를 인정하면 시효가 멈춥니다. 내용증명으로 청구한 것만으로는 6개월 안에 소송 등을 하지 않으면 효력이 없습니다.</p>
<h2>위자료와 재산분할은 어떻게 다른가</h2>
${h.table(['', '위자료', '재산분할'], [
  ['성격', '혼인 파탄의 잘못에 대한 배상', '혼인 중 함께 모은 재산의 청산'],
  ['잘못이 있어야 하나', '상대방의 잘못이 있어야 함', '잘못과 상관없음'],
  ['금액 기준', '법정 기준 없음, 법원이 정함', '순재산 × 기여도'],
  ['청구 기한', `이혼한 날부터 ${V.tortKnowYears}년`, `이혼한 날부터 ${V.divisionYears}년`],
  ['제3자에게 청구', '가능 (외도 상대방 등)', '불가'],
])}
<p>재산분할 금액은 ${h.a('jaesan-bunhal', '재산분할 계산기')}에서 기여도를 바꿔 가며 볼 수 있습니다. 두 청구는 한 소송에서 함께 낼 수 있습니다.</p>
<h2>위자료가 인정되는 경우</h2>
<p>재판상 이혼 사유가 되는 잘못이 대표적입니다. 배우자의 부정한 행위, 악의의 유기, 배우자나 그 직계존속의 심히 부당한 대우 등입니다. 양쪽 책임이 비슷하다고 보면 위자료를 인정하지 않기도 합니다. 증거는 문자와 메신저 대화, 사진, 카드 사용 내역, 진단서, 상담 기록 등 합법적으로 얻은 것이어야 합니다.</p>
<h2>세금</h2>
<p>정신적 손해에 대한 배상으로 받은 위자료 자체에는 소득세나 증여세를 매기지 않는 것이 과세 실무입니다. 다만 위자료를 돈 대신 부동산으로 주면 준 사람이 그 부동산을 판 것으로 보아 ${h.a('yangdo-sodeukse', '양도소득세')}가 나올 수 있습니다. 이 점이 부동산을 넘겨줘도 양도로 보지 않는 재산분할과 다릅니다.</p>
<h2>이 페이지가 다루지 않는 위자료</h2>
<p>교통사고, 의료사고, 명예훼손 등 다른 불법행위의 위자료는 기준과 절차가 달라 여기서 다루지 않습니다. 이 페이지의 기한은 ${h.date(h.P.sources.mb766.published!)} 시행 민법을 ${h.date(h.P.retrieved_at)}에 확인해 계산한 것이며, 이혼 위자료를 이혼한 날부터 세는 부분은 법 조문이 아니라 판례에 따른 설명이므로, 기한이 가깝다면 전문가에게 확인하십시오. 절차와 날짜는 ${h.a('hyeobui-ihon', '협의이혼 절차')}에 있습니다.</p>`;
    },
  },
  en: {
    slug: 'divorce-damages', nav: 'Divorce damages deadline', card: 'The last day to claim damages, and how they differ from property division',
    title: 'Divorce damages Korea 2026: time limit and how they work',
    description: 'Divorce damages in Korea 2026: enter the divorce date or the day you learned of an affair to get the last day to claim, and how damages differ from division.',
    h1: 'Divorce damages in Korea 2026: until when can I claim?',
    intro: 'Divorce damages in Korea (wijaryo) compensate the distress caused by the fault that ended the marriage. Enter a date to see the last day on which a claim can still be brought.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `Wijaryo means damages for mental distress; this page covers only those linked to a divorce. The Civil Act applies the rules on a broken engagement to judicial divorce, so a spouse can claim compensation for property loss and for mental suffering from the spouse at fault. A third party who helped to break the marriage, such as the other person in an affair, can be sued in tort as well. No statute or official scale sets the amount: the court weighs the length of the marriage, the nature and degree of the fault, and the parties’ ages and means. This calculator therefore computes the time limit, not an amount. A claim for damages is time-barred ${V.tortKnowYears} years after the victim learned of the damage and of the person liable, and ${V.tortMaxYears} years after the wrongful act. Against a spouse, this page counts the ${V.tortKnowYears} years from the day the divorce takes effect, since the Supreme Court holds that the damage is fixed at the time of divorce (27 May 1993, 92Meu143): a divorce on ${h.date(e.d)} allows a claim until ${h.date(e.t.known)}. Property division, by contrast, shares what was built up during the marriage whoever was at fault, and is claimed and computed separately.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: 'How much are divorce damages in Korea?', a: 'There is no statutory amount and no official scale. The court sets a figure from the length of the marriage, the cause of the breakdown and the degree of fault, whether there are children, and each party’s age, work and means. Averages quoted online are not official statistics, so this site gives none. Where a couple has assets, the large sums usually move through property division, not damages.' },
        { q: 'Can I claim damages after a divorce by agreement?', a: `Yes. Damages can be agreed as part of a divorce by agreement or claimed in court afterwards. The claim is time-barred ${V.tortKnowYears} years after the divorce, so record the damages in the agreement or sue within the period. A clause by which each spouse waives all further claims makes a later claim very difficult.` },
        { q: 'Does the spouse at fault still share in the property?', a: 'Yes. Property division settles what the couple built up together, according to contribution, and does not depend on fault. A spouse who had an affair can claim his or her share, and the other spouse claims damages separately. Courts sometimes take the compensatory element into account when fixing the division.' },
        { q: 'What is the time limit against the third party in an affair?', a: `The earlier of ${V.tortKnowYears} years from learning of the affair and of the person’s identity, and ${V.tortMaxYears} years from the act. A claim is possible without divorcing. Case law holds that a relationship begun after the marriage had already broken down in fact is not a tort. Evidence gathered by illegal recording or tracking can itself be an offence.` },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>Divorce damages in Korea: the time limits</h2>
${h.table(['Against', 'The period starts', 'Length', 'Example'], [
  ['The spouse (divorce damages)', 'When the divorce takes effect (report or final judgment)', `${V.tortKnowYears} years`, `Divorce on ${h.date(e.d)} → ${h.date(e.t.known)}`],
  ['The third party', 'On learning of the affair and of the person', `${V.tortKnowYears} years`, `Learned on ${h.date(e.d)} → ${h.date(e.t.known)}`],
  ['The third party', 'On the date of the act', `${V.tortMaxYears} years`, 'Whichever comes first'],
], h.src('mb766'))}
<p>Bringing a claim in court, or an acknowledgment of the debt by the other side, interrupts the period. A demand letter alone has no lasting effect unless court action follows within six months.</p>
<h2>Damages and property division compared</h2>
${h.table(['', 'Damages', 'Property division'], [
  ['Nature', 'Compensation for the fault that ended the marriage', 'Settlement of what was built up together'],
  ['Is fault needed?', 'Yes, the other party’s fault', 'No'],
  ['Amount', 'No legal scale; set by the court', 'Net assets × contribution'],
  ['Time limit', `${V.tortKnowYears} years from the divorce`, `${V.divisionYears} years from the divorce`],
  ['Against a third party', 'Possible', 'Not possible'],
])}
<p>The ${h.a('jaesan-bunhal', 'property division calculator')} shows the division at different contribution rates. Both claims can be brought in the same proceedings.</p>
<h2>When damages are awarded</h2>
<p>Typically for the faults that are grounds for judicial divorce: adultery, malicious desertion, or serious mistreatment by the spouse or the spouse’s parents. Where both are found equally responsible, the court may award nothing. Evidence must be lawfully obtained: messages, photographs, card statements, medical certificates, counselling records.</p>
<h2>Tax</h2>
<p>Damages for mental distress are not treated as income or as a gift in tax practice. If they are paid in real estate rather than money, however, the payer is treated as having sold the property and ${h.a('yangdo-sodeukse', 'capital gains tax')} can be due. That is the difference from property division, where a transfer of real estate is not treated as a sale.</p>
<h2>What this page does not cover</h2>
<p>Damages for road accidents, medical accidents or defamation follow other standards and are not covered here. The time limits follow the Civil Act in force since ${h.date(h.P.sources.mb766.published!)}, as read on ${h.date(h.P.retrieved_at)}; the starting point for claims between spouses comes from case law, not from the text of the Act, so have it checked if the date is close. Steps and dates are on the ${h.a('hyeobui-ihon', 'uncontested divorce')} page.</p>`;
    },
  },
});
