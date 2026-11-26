import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => { const X = h.P.exemple.valeurs; const d = h.M.mkDate(X.y, X.m, X.d); const s = h.M.mkDate(X.y, 11, 10); return { X, d, s, last: h.M.optionDeadline(d), st: h.M.limitedSteps(s) }; };

export default defineGuide({
  id: 'hanjeong-seungin', group: 'sangsok', order: 2, mini: 'hanjeong-seungin',
  related: ['sangsok-pogi', 'sangsokse', 'yuryubun'],
  sources: ['mb1019', 'mb1030', 'gs3'],
  ko: {
    slug: 'hanjeong-seungin', nav: '한정승인 절차', card: '신고 기한과 그 뒤 공고·채권신고 날짜',
    title: '한정승인 2026: 신고 기한과 공고·청산 절차 날짜',
    description: '한정승인 2026: 안 날과 법원 결정문을 받은 날을 넣으면 신고 마지막 날, 채권자 공고 기한(5일), 채권 신고기간(2개월 이상)이 끝나는 날을 계산합니다.',
    h1: '한정승인 2026: 신고부터 청산까지 날짜 계산',
    intro: '한정승인은 물려받은 재산 범위 안에서만 고인의 빚을 갚겠다는 신고입니다. 안 날과 결정문을 받은 날을 넣으면 그 뒤에 지켜야 할 날짜들을 보여 드립니다.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `한정승인은 상속으로 얻은 재산의 한도에서만 고인의 빚과 유증을 갚는 조건으로 상속을 받아들이는 것입니다. 빚이 재산보다 많아도 상속인 자기 재산으로 갚을 책임은 없습니다. 상속개시가 있음을 안 날부터 ${V.optMonths}개월 안에 상속재산 목록을 붙여 가정법원에 신고해야 합니다. ${h.date(e.d)}에 알았다면 ${h.date(e.last)}까지입니다. 법원이 신고를 수리하면 절차가 끝나는 것이 아니라 시작됩니다. 한정승인자는 ${V.noticeDays}일 안에 채권자와 유증받은 사람에게 ${V.claimMonths}개월 이상의 기간을 정해 채권을 신고하라고 공고해야 합니다. 예를 들어 ${h.date(e.s)}에 결정문을 받았다면 ${h.date(e.st.notice)}까지 공고하고, 채권 신고기간은 빨라도 ${h.date(e.st.claimsEnd)}에 끝납니다. 그 기간이 끝난 뒤 상속재산으로 채권자들에게 채권액 비율대로 갚습니다. 기간이 지난 뒤에야 빚이 더 많다는 것을 알게 된 사람은 그 사실을 안 날부터 ${V.optMonths}개월 안에 특별한정승인을 할 수 있습니다. 인지액은 신고인 1명당 ${h.won(V.feePerApplicant)}입니다.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: '한정승인을 하면 내 재산은 안전한가요?', a: '상속받은 재산 범위 안에서만 갚으면 되므로 원래 가지고 있던 내 재산과 월급에는 강제집행을 할 수 없습니다. 채권자가 소송을 걸면 판결문에 상속재산의 범위 안에서 지급하라는 문구가 들어갑니다. 다만 재산목록에 고의로 빠뜨린 재산이 있거나 상속재산을 숨기고 써 버리면 단순승인으로 바뀌어 전부 책임지게 됩니다.' },
        { q: '신문 공고는 꼭 해야 하나요?', a: `법은 한정승인을 한 날부터 ${V.noticeDays}일 안에 일반 채권자에게 공고하도록 정하고, 이미 알고 있는 채권자에게는 따로 통지하도록 합니다. 공고는 보통 일간신문에 내며 비용이 따로 듭니다. 공고와 통지를 하지 않고 일부 채권자에게만 갚아서 다른 채권자가 손해를 보면 한정승인자가 배상 책임을 질 수 있습니다.` },
        { q: '특별한정승인은 언제 쓸 수 있나요?', a: `사망 후 ${V.optMonths}개월이 지나 이미 단순승인이 된 뒤에, 빚이 재산보다 많다는 사실을 큰 잘못 없이 몰랐다가 알게 된 경우입니다. 독촉장이나 소장을 받고서야 빚을 안 경우가 전형입니다. 그 사실을 안 날부터 ${V.optMonths}개월 안에 신고하고, 이미 처분한 상속재산이 있으면 목록과 가액을 함께 내야 합니다. 법원은 몰랐던 데 중대한 과실이 없었는지를 살핍니다.` },
        { q: '한정승인을 하면 세금 문제는 없나요?', a: '상속받은 부동산이 경매나 매각으로 처분되면 양도소득세가 한정승인자에게 나올 수 있습니다. 취득가액은 상속개시일의 평가액이고 처분가가 그보다 높으면 차익이 생기기 때문입니다. 부동산에 대한 취득세와 재산세도 상속인에게 부과됩니다. 부동산이 포함된 상속이라면 신고 전에 이 부분을 확인하십시오.' },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>한정승인 절차와 날짜</h2>
${h.table(['단계', '기한', `예 (${h.date(e.d)}에 안 경우)`], [
  ['1. 재산과 빚 조회', '바로', '안심상속 원스톱 서비스'],
  ['2. 한정승인 신고 (재산목록 첨부)', `안 날부터 ${V.optMonths}개월`, h.date(e.last)],
  ['3. 법원의 수리 결정', '신고 후 수 주', `${h.date(e.s)}에 결정문 수령 가정`],
  ['4. 채권자 공고와 통지', `결정 후 ${V.noticeDays}일 안`, h.date(e.st.notice)],
  ['5. 채권 신고기간', `${V.claimMonths}개월 이상`, `빨라도 ${h.date(e.st.claimsEnd)}까지`],
  ['6. 비율대로 변제 (배당)', '신고기간이 끝난 뒤', ''],
], h.src('mb1030'))}
<h2>재산목록이 가장 중요합니다</h2>
<p>신고서에는 고인의 적극재산(예금, 부동산, 자동차, 보증금, 받을 돈)과 소극재산(대출, 카드값, 세금, 보증채무)을 모두 적습니다. 금액을 정확히 모르면 아는 범위에서 적고 '조회 중'이라고 밝혀도 됩니다. 문제가 되는 것은 알면서 빼는 경우입니다. 고의로 재산목록에 적지 않으면 단순승인을 한 것으로 봅니다.</p>
<h2>수리 뒤에 하는 일</h2>
<p>법원 결정은 한정승인의 요건을 갖췄다는 확인일 뿐이고, 빚을 정리하는 일은 한정승인자가 직접 합니다. 공고 기간 동안에는 어떤 채권자에게도 먼저 갚지 않아도 됩니다. 기간이 끝나면 신고한 채권자와 알고 있는 채권자에게 상속재산으로 채권액 비율에 따라 갚습니다. 담보가 있는 채권자가 먼저입니다. 상속재산을 돈으로 바꿔야 하면 민사집행법에 따른 경매로 팔아야 합니다. 빚이 재산보다 훨씬 많고 채권자가 여럿이면 법원에 상속재산 파산을 신청해 법원이 배당하게 하는 방법도 있습니다.</p>
<h2>누가 한정승인을 하고 누가 포기할까</h2>
<p>공동상속인은 각자 따로 정할 수 있습니다. 흔한 방법은 1순위 상속인 가운데 한 사람만 한정승인을 하고 나머지는 ${h.a('sangsok-pogi', '상속포기')}를 하는 것입니다. 한 사람이라도 상속인으로 남으면 빚이 다음 순위 친척에게 넘어가지 않기 때문입니다. 신고 인지액은 1명당 ${h.won(V.feePerApplicant)}입니다.</p>
<h2>기한 계산에서 주의할 점</h2>
<p>계산기는 마지막 날이 토요일, 일요일이거나 날짜가 정해진 공휴일이면 다음 평일로 계산합니다. 설·추석 연휴와 대체공휴일은 반영하지 않으므로 연휴가 끼어 있으면 법원에 확인하십시오. 채권 신고기간은 '2개월 이상'이라 공고문에 정한 날짜가 기준이 됩니다. 재산이 빚보다 많다는 것이 분명하면 한정승인 대신 그대로 상속받고 ${h.a('sangsokse', '상속세')} 신고를 준비하십시오. 이 페이지는 ${h.date(h.P.sources.mb1030.published!)} 시행 민법을 ${h.date(h.P.retrieved_at)}에 확인해 썼습니다.</p>`;
    },
  },
  en: {
    slug: 'qualified-acceptance', nav: 'Qualified acceptance', card: 'Filing deadline, then the notice and claims dates',
    title: 'Qualified acceptance in Korea 2026: deadline and steps',
    description: 'Qualified acceptance in Korea 2026: enter the day you learned and the day of the court decision to get the filing deadline, the 5-day notice and claims period.',
    h1: 'Qualified acceptance in Korea 2026: the dates from filing to payment',
    intro: 'Qualified acceptance (hanjeong seungin) lets an heir in Korea pay the deceased’s debts only out of what was inherited. Enter two dates to see every deadline that follows.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `A qualified acceptance is an acceptance of the inheritance on condition that the deceased’s debts and bequests are paid only up to the value of the inherited assets; the heir’s own property is not at stake even if debts are larger. It must be filed with the family court, with an inventory of the estate, within ${V.optMonths} months of learning that the succession opened: by ${h.date(e.last)} for an heir who learned on ${h.date(e.d)}. The court’s acceptance starts the procedure rather than ending it. Within ${V.noticeDays} days the heir must give public notice to creditors and legatees, setting a period of at least ${V.claimMonths} months for claims. With a decision received on ${h.date(e.s)}, notice is due by ${h.date(e.st.notice)} and the claims period ends on ${h.date(e.st.claimsEnd)} at the earliest. After that the estate is paid out to creditors in proportion to their claims. An heir who discovers only after the period that debts exceed assets can file a special qualified acceptance within ${V.optMonths} months of that discovery. The court stamp is ${h.won(V.feePerApplicant)} per person.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: 'Is my own property safe after a qualified acceptance?', a: 'Yes: debts are payable only out of the inherited assets, so your own savings and salary cannot be seized for them. If a creditor sues, the judgment orders payment within the limits of the estate. That protection is lost if an asset was knowingly left off the inventory or if estate assets are hidden or used up: the acceptance then becomes unconditional.' },
        { q: 'Is the public notice compulsory?', a: `The Civil Act requires public notice to creditors within ${V.noticeDays} days of the qualified acceptance, and individual notice to creditors already known. The notice is usually placed in a daily newspaper at the heir’s cost. An heir who skips it and pays some creditors, to the loss of others, can be liable to them for damages.` },
        { q: 'When can the special qualified acceptance be used?', a: `When the ${V.optMonths} months have passed, acceptance is deemed, and the heir then learns, without gross negligence in not knowing earlier, that debts exceed assets: typically on receiving a demand letter or a lawsuit. The filing is due within ${V.optMonths} months of learning it, with a list and valuation of any estate asset already disposed of.` },
        { q: 'Does a qualified acceptance avoid all taxes?', a: 'No. If inherited real estate is auctioned or sold to pay creditors, capital gains tax can fall on the heir, because the acquisition value is the value at death and a higher sale price creates a gain. Acquisition tax and property tax on inherited real estate are also charged to the heir. Check this before filing when the estate includes property.' },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>Qualified acceptance in Korea: steps and dates</h2>
${h.table(['Step', 'Time limit', `Example (learned on ${h.date(e.d)})`], [
  ['1. Look up assets and debts', 'At once', 'One-stop inheritance inquiry'],
  ['2. File with the inventory', `${V.optMonths} months from learning`, h.date(e.last)],
  ['3. Court decision accepting the filing', 'Some weeks later', `Decision received on ${h.date(e.s)}`],
  ['4. Public notice and individual notices', `Within ${V.noticeDays} days`, h.date(e.st.notice)],
  ['5. Claims period', `At least ${V.claimMonths} months`, `${h.date(e.st.claimsEnd)} at the earliest`],
  ['6. Pro rata payment', 'After the claims period', ''],
], h.src('mb1030'))}
<h2>The inventory matters most</h2>
<p>The filing lists what the deceased owned (savings, real estate, vehicles, deposits, money owed to him) and owed (loans, card debt, taxes, guarantees). Where an amount is unknown, state what you know and that the inquiry is pending. The risk lies in leaving out something you know of: a deliberate omission is treated as outright acceptance.</p>
<h2>After the court’s decision</h2>
<p>The decision only confirms that the conditions are met; settling the debts is the heir’s job. During the claims period no creditor has to be paid. When it ends, the estate is distributed among the creditors who filed and those already known, in proportion to their claims, secured creditors first. Assets that must be turned into money are sold by auction under the Civil Execution Act. Where debts far exceed assets and creditors are many, the heir can instead apply for bankruptcy of the estate and let the court distribute it.</p>
<h2>Who accepts and who renounces</h2>
<p>Each co-heir decides separately. A common arrangement is for one first-rank heir to file a qualified acceptance while the others ${h.a('sangsok-pogi', 'renounce')}: as long as one heir remains, the debts do not move on to the next rank of relatives. The stamp is ${h.won(V.feePerApplicant)} per person filing.</p>
<h2>Points to watch in the dates</h2>
<p>The calculator moves a last day falling on a weekend or a fixed-date public holiday to the next working day; lunar holidays (Seollal, Chuseok) and substitute holidays are not handled, so check with the court around them. The claims period is “at least” ${V.claimMonths} months: the date printed in your notice is the one that counts. If assets clearly exceed debts, accept the inheritance and prepare the ${h.a('sangsokse', 'inheritance tax')} return instead. This page follows the Civil Act in force since ${h.date(h.P.sources.mb1030.published!)}, as read on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
