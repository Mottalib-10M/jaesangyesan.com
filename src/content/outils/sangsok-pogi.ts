import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => { const X = h.P.exemple.valeurs; const d = h.M.mkDate(X.y, X.m, X.d); return { X, d, last: h.M.optionDeadline(d) }; };

export default defineGuide({
  id: 'sangsok-pogi', group: 'sangsok', order: 1, mini: 'sangsok-pogi',
  related: ['hanjeong-seungin', 'sangsokse', 'yuryubun'],
  sources: ['mb1019', 'mb1041', 'mb1000', 'gs3', 'songdal'],
  ko: {
    slug: 'sangsok-pogi', nav: '상속포기 기한', card: '언제까지 포기해야 하고, 그 뒤 빚은 누구에게 가는지',
    title: '상속포기 2026: 3개월 기한 계산·다음 상속인',
    description: '상속포기 2026: 사망 사실을 안 날을 넣으면 가정법원 신고 마지막 날을 계산하고, 포기한 뒤 빚이 어느 가족에게 넘어가는지와 법원 수수료를 알려 드립니다.',
    h1: '상속포기 2026: 언제까지 해야 하고 빚은 누구에게 갈까',
    intro: '상속포기는 고인의 빚을 물려받지 않으려고 상속 자체를 받지 않겠다고 가정법원에 신고하는 것입니다. 안 날을 넣으면 마지막 날과 다음 상속인을 알려 드립니다.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `상속이 시작되면 상속인은 고인의 재산뿐 아니라 빚도 함께 물려받습니다. 이를 피하려면 상속개시가 있음을 안 날부터 ${V.optMonths}개월 안에 고인의 마지막 주소지 가정법원에 상속포기를 신고해야 합니다. 보통은 사망한 날이 안 날입니다. 예를 들어 ${h.date(e.d)}에 사망 사실을 알았다면 ${h.date(e.last)}까지 신고서를 내야 합니다. 기한 안에 아무것도 하지 않거나, 그 전에 고인의 예금을 찾아 쓰거나 재산을 팔면 상속을 그대로 받아들인 것으로 봅니다. 포기하면 처음부터 상속인이 아니었던 것이 되고, 그 몫은 같은 순위의 다른 상속인에게 갑니다. 같은 순위가 모두 포기하면 다음 순위로 넘어갑니다. 순위는 자녀 등 직계비속, 부모 등 직계존속, 형제자매, 4촌 이내 방계혈족 순서이며 배우자는 직계비속이나 직계존속과 함께 상속합니다. 그래서 자녀가 포기하면 빚이 손자녀나 고인의 부모, 형제자매에게 넘어갈 수 있습니다. 법원에 내는 인지액은 신고인 1명당 ${h.won(V.feePerApplicant)}입니다.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: '상속포기 기한 3개월은 사망한 날부터 세나요?', a: `법은 '상속개시 있음을 안 날'부터 ${V.optMonths}개월이라고 정합니다. 함께 살던 가족은 사망한 날이 곧 안 날입니다. 연락이 끊겼다가 뒤늦게 사망을 알았거나, 앞 순위가 모두 포기해서 자기가 상속인이 되었다는 것을 나중에 안 경우에는 그 사실을 안 날부터 셉니다. 안 날을 증명할 자료를 함께 내는 것이 안전합니다.` },
        { q: '자녀가 모두 상속포기하면 빚은 누구에게 가나요?', a: '고인의 배우자가 살아 있고 자녀 전원이 포기하면 배우자가 단독으로 상속합니다. 2023년 3월 대법원 전원합의체 결정 이후 이 경우 손자녀에게는 넘어가지 않습니다. 배우자까지 포기하면 손자녀, 고인의 부모, 형제자매, 4촌 이내 방계혈족 순서로 넘어갑니다. 그래서 가족 한 명이 한정승인을 하고 나머지가 포기하는 방법을 많이 씁니다.' },
        { q: '상속포기를 하면 사망보험금도 못 받나요?', a: '수익자가 상속인으로 지정된 사망보험금은 상속인의 고유재산으로 보는 것이 판례여서, 상속포기를 해도 받을 수 있는 경우가 많습니다. 유족연금도 마찬가지입니다. 반대로 고인이 받을 돈이었던 예금, 퇴직금, 환급금은 상속재산이므로 손대면 안 됩니다. 보험 계약 내용에 따라 다르니 받기 전에 확인하십시오.' },
        { q: '기한을 넘기면 방법이 없나요?', a: `기한 전이라면 가정법원에 기간 연장을 청구할 수 있습니다. 기한이 지났더라도 빚이 재산보다 많다는 사실을 큰 잘못 없이 몰랐다면, 그 사실을 안 날부터 ${V.optMonths}개월 안에 특별한정승인을 할 수 있습니다. 미성년자일 때 단순승인이 된 사람은 성년이 된 뒤 빚이 많다는 사실을 안 날부터 ${V.optMonths}개월 안에 한정승인을 할 수 있습니다.` },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>상속포기 기한은 이렇게 셉니다</h2>
<p>안 날은 넣지 않고 다음 날부터 세어 ${V.optMonths}개월째 되는 달의 같은 날에 끝납니다. ${h.date(e.d)}에 알았다면 ${h.date(e.last)}이 마지막 날입니다. 그날이 토요일이나 공휴일이면 다음 평일로 넘어갑니다. 우편으로 낼 때는 법원에 도착한 날이 기준이므로 여유를 두십시오. 전자소송으로도 낼 수 있습니다.</p>
${h.table(['안 날', '신고 마지막 날'], ['2026-08-31', '2026-09-12', '2026-10-01', '2026-11-30', '2026-12-15'].map((d) => [h.date(d), h.date(h.M.optionDeadline(d))]), '토·일요일과 날짜가 정해진 공휴일(1월 1일, 3월 1일 등)은 다음 평일로 계산 · 설·추석 연휴와 대체공휴일은 반영하지 않음')}
<h2>포기한 뒤 빚은 누구에게 넘어가나</h2>
${h.table(['순위', '상속인', '배우자'], [
  ['1순위', '직계비속 (자녀, 자녀가 없거나 모두 포기하면 손자녀)', '함께 상속'],
  ['2순위', '직계존속 (부모, 조부모)', '함께 상속'],
  ['3순위', '형제자매', '앞 순위가 없으면 배우자 단독'],
  ['4순위', '4촌 이내 방계혈족 (조카, 삼촌·고모·이모, 사촌)', ''],
], h.src('mb1000'))}
<p>같은 순위에 여러 명이 있으면 포기하지 않은 사람이 포기한 사람 몫까지 받습니다. 한 순위가 모두 포기하면 다음 순위가 상속인이 되고, 그 사람들은 자기가 상속인이 된 것을 안 날부터 다시 ${V.optMonths}개월 안에 포기할 수 있습니다. 빚이 친척에게 차례로 넘어가는 일을 막으려면 미리 알려 함께 신고하는 것이 좋습니다.</p>
<h2>포기 전에 하면 안 되는 일</h2>
<ul>
<li>고인 명의 예금을 찾아 쓰거나 계좌를 해지하는 일</li>
<li>고인의 자동차, 부동산, 주식을 팔거나 명의를 옮기는 일</li>
<li>고인이 받을 돈을 대신 받아 쓰는 일</li>
</ul>
<p>이런 처분을 하면 단순승인을 한 것으로 봅니다. 포기 신고가 받아들여진 뒤에도 재산을 숨기거나 써 버리면 같은 결과가 됩니다. 장례비를 고인의 예금에서 치르는 것이 어디까지 허용되는지는 다툼이 있으므로 영수증을 남기고 법원이나 법률구조공단에 먼저 물어보십시오.</p>
<h2>신고에 드는 돈과 서류</h2>
<p>인지액은 신고인 1명당 ${h.won(V.feePerApplicant)}이고, 여기에 송달료(${h.date(V.songdalSince)}부터 1회분 ${h.won(V.songdalUnit)}, 횟수는 법원 안내에 따름)를 냅니다. 서류는 상속포기 심판청구서, 고인의 기본증명서·가족관계증명서·말소자 주민등록초본, 신고인의 가족관계증명서·주민등록등본·인감증명서 등입니다. 법원마다 요구 서류가 조금씩 다르니 관할 가정법원 안내를 확인하십시오.</p>
<h2>상속포기와 한정승인 가운데 무엇을 고를까</h2>
<p>상속포기는 간단하지만 빚이 다음 순위로 넘어갑니다. ${h.a('hanjeong-seungin', '한정승인')}은 물려받은 재산 범위 안에서만 빚을 갚는 방법으로, 절차가 더 길지만 거기서 상속이 끝납니다. 재산이 빚보다 많다면 포기할 이유가 없고, 그때는 ${h.a('sangsokse', '상속세')}를 확인하십시오. 재산과 빚은 안심상속 원스톱 서비스로 한 번에 조회할 수 있습니다. 이 페이지는 ${h.date(h.P.sources.mb1019.published!)} 시행 민법을 ${h.date(h.P.retrieved_at)}에 확인해 썼습니다.</p>`;
    },
  },
  en: {
    slug: 'renounce-inheritance', nav: 'Renouncing an inheritance', card: 'The deadline to renounce, and who inherits the debts next',
    title: 'Renouncing an inheritance in Korea 2026: 3-month limit',
    description: 'Renouncing an inheritance in Korea 2026: enter the day you learned of the death to get the last filing day, who inherits the debts next and the court fee.',
    h1: 'Renouncing an inheritance in Korea 2026: deadline and next heirs',
    intro: 'Renouncing an inheritance in Korea means telling the family court you take nothing, assets or debts. Enter the day you learned of the death to see the last day to file and who inherits next.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `When a person dies in Korea, the heirs take over the debts as well as the assets. To avoid that, an heir must file a renunciation with the family court of the deceased’s last address within ${V.optMonths} months of the day he or she learned that the succession had opened, usually the day of death. An heir who learned of the death on ${h.date(e.d)} must file by ${h.date(e.last)}. Doing nothing within the period, or withdrawing the deceased’s savings or selling an asset before filing, counts as accepting the inheritance outright. A renunciation is retroactive: the heir is treated as never having been one, and the share passes to the other heirs of the same rank. When a whole rank renounces, the next rank inherits. The order is descendants, then ascendants, then siblings, then collateral relatives up to the fourth degree, the spouse inheriting together with descendants or ascendants. Children who renounce can therefore pass the debts on to grandchildren, to the deceased’s parents or to siblings. The court stamp is ${h.won(V.feePerApplicant)} per person filing.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: 'Do the three months run from the date of death?', a: `The Civil Act counts ${V.optMonths} months from the day the heir learned that the succession had opened. For family living with the deceased that is the day of death. For an heir who heard of the death later, or who became an heir only because everyone in the prior rank renounced, it is the day he or she learned of it. Evidence of that date should be filed with the petition.` },
        { q: 'If all the children renounce, who inherits the debts?', a: 'If the deceased’s spouse is alive and all the children renounce, the spouse inherits alone: since a Supreme Court en banc decision of March 2023 the debts no longer pass to the grandchildren in that case. If the spouse renounces too, they pass to the grandchildren, then the deceased’s parents, siblings and relatives up to the fourth degree.' },
        { q: 'Can an heir living abroad renounce?', a: 'Yes. The petition goes to the family court of the deceased’s last address in Korea and can be filed by post or by a representative holding a power of attorney. Documents signed abroad generally need a consular or apostille certification, which takes time, so start well before the three-month limit or ask the court to extend it.' },
        { q: 'What if the deadline has passed?', a: `Before it expires, the court can extend the period on request. After it, an heir who did not know, without gross negligence, that the debts exceeded the assets can still file a special qualified acceptance within ${V.optMonths} months of learning it. A person who was a minor when acceptance was deemed can do so within ${V.optMonths} months of learning of the excess debt after coming of age.` },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>Renouncing an inheritance in Korea: counting the three months</h2>
<p>The day you learned is not counted; the period ends on the same date ${V.optMonths} months later. Learning on ${h.date(e.d)} gives ${h.date(e.last)} as the last day, moved to the next working day if it falls on a Saturday or a public holiday. A petition sent by post must reach the court by then. Electronic filing is available.</p>
${h.table(['Day you learned', 'Last day to file'], ['2026-08-31', '2026-09-12', '2026-10-01', '2026-11-30', '2026-12-15'].map((d) => [h.date(d), h.date(h.M.optionDeadline(d))]), 'Weekends and fixed-date public holidays (1 January, 1 March…) moved to the next working day; lunar and substitute holidays not counted')}
<h2>Who inherits the debts after a renunciation</h2>
${h.table(['Rank', 'Heirs', 'Spouse'], [
  ['First', 'Descendants (children; grandchildren if there are no children or all renounce)', 'Inherits with them'],
  ['Second', 'Ascendants (parents, grandparents)', 'Inherits with them'],
  ['Third', 'Siblings', 'The spouse alone comes before them'],
  ['Fourth', 'Collaterals up to the 4th degree (nephews, uncles, aunts, cousins)', ''],
], h.src('mb1000'))}
<p>Within a rank, those who do not renounce take the shares of those who do. When a whole rank renounces, the next rank becomes heir and has its own ${V.optMonths} months, counted from the day each person learns of it. To stop debts travelling from relative to relative, warn them and file together.</p>
<h2>What not to do before filing</h2>
<ul>
<li>Withdraw or close the deceased’s bank accounts</li>
<li>Sell or transfer the deceased’s car, property or shares</li>
<li>Collect money owed to the deceased and spend it</li>
</ul>
<p>Such acts count as outright acceptance, and so does hiding or using up assets after the renunciation is accepted. How far funeral costs may be paid from the deceased’s account is disputed: keep receipts and ask the court or the Korea Legal Aid Corporation first.</p>
<h2>Cost and documents</h2>
<p>The stamp is ${h.won(V.feePerApplicant)} per person filing, plus service fees (${h.won(V.songdalUnit)} per round since ${h.date(V.songdalSince)}, the number of rounds being set by the court). The file contains the petition, the deceased’s basic certificate, family relations certificate and cancelled resident record, and each petitioner’s family relations certificate, resident register copy and seal certificate. Courts differ slightly, so check the notice of the competent family court.</p>
<h2>Renunciation or qualified acceptance?</h2>
<p>Renunciation is simple but pushes the debts to the next rank. A ${h.a('hanjeong-seungin', 'qualified acceptance')} limits repayment to what was inherited; it takes longer, but the succession stops there. If assets exceed debts there is no reason to renounce, and ${h.a('sangsokse', 'inheritance tax')} becomes the question. Assets and debts can be looked up together through the one-stop inheritance inquiry. This page follows the Civil Act in force since ${h.date(h.P.sources.mb1019.published!)}, as read on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
