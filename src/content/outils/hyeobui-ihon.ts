import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => { const X = h.P.exemple.valeurs; const d = h.M.mkDate(X.y, X.m, X.d); return { d, a: h.M.agreedDivorce(d, true), b: h.M.agreedDivorce(d, false) }; };

export default defineGuide({
  id: 'hyeobui-ihon', group: 'ihon', order: 1, mini: 'hyeobui-ihon',
  related: ['jaesan-bunhal', 'yangyukbi', 'wijaryo'],
  sources: ['mb836', 'gj75', 'mb837'],
  ko: {
    slug: 'hyeobui-ihon', nav: '협의이혼 절차', card: '숙려기간이 끝나는 날과 이혼신고 기한',
    title: '협의이혼 절차 2026: 숙려기간·확인 가능일·신고 기한',
    description: '협의이혼 절차 2026: 법원에서 안내받은 날과 자녀 유무를 넣으면 숙려기간(1개월·3개월)이 끝나 확인받을 수 있는 날과 이혼신고 마지막 날을 계산합니다.',
    h1: '협의이혼 절차 2026: 언제 확인받고 언제까지 신고할까',
    intro: '협의이혼 절차는 가정법원의 안내, 숙려기간, 이혼의사 확인, 이혼신고 순서로 진행됩니다. 안내받은 날을 넣으면 그 뒤의 날짜를 계산해 드립니다.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `협의이혼은 부부가 이혼에 합의하고 가정법원의 확인을 받아 신고하는 방법입니다. 먼저 부부가 함께 등록기준지나 주소지 가정법원에 가서 이혼의사 확인을 신청하고 이혼에 관한 안내를 받습니다. 안내를 받은 날부터 숙려기간이 지나야 확인을 받을 수 있습니다. 숙려기간은 양육해야 할 자녀(임신 중인 자녀 포함)가 있으면 ${V.waitChild}개월, 없으면 ${V.waitNoChild}개월입니다. 예를 들어 ${h.date(e.d)}에 안내를 받았다면 자녀가 있는 경우 ${h.date(e.a.confirm)}, 없는 경우 ${h.date(e.b.confirm)}부터 확인을 받을 수 있습니다. 확인 기일에는 두 사람이 함께 출석해야 합니다. 미성년 자녀가 있으면 양육자와 양육비, 면접교섭, 친권자에 관한 협의서를 미리 내야 합니다. 확인서 등본을 받은 날부터 ${V.reportMonths}개월 안에 시·구·읍·면 사무소에 이혼신고를 해야 이혼이 성립하고, 이 기간을 넘기면 확인의 효력이 사라집니다. 재산분할과 위자료는 이 절차에서 법원이 정해 주지 않으므로 따로 합의하거나 청구해야 합니다.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: '숙려기간을 줄이거나 없앨 수 있나요?', a: `가정폭력으로 한쪽에게 참을 수 없는 고통이 예상되는 등 이혼을 해야 할 급박한 사정이 있으면 가정법원이 숙려기간을 단축하거나 면제할 수 있습니다. 신청할 때 사유서와 진단서, 신고 기록 같은 자료를 함께 냅니다. 그런 사정이 없으면 자녀가 있을 때 ${V.waitChild}개월, 없을 때 ${V.waitNoChild}개월을 기다려야 합니다.` },
        { q: '확인 기일에 한 사람이 안 나오면 어떻게 되나요?', a: '법원은 보통 확인 기일을 두 번 정해 줍니다. 첫 기일에 한쪽이나 양쪽이 나오지 않으면 두 번째 기일에 출석할 수 있고, 두 번째에도 나오지 않으면 신청을 취하한 것으로 봅니다. 그 경우 처음부터 다시 신청해야 하고 숙려기간도 새로 시작됩니다. 재외국민이나 수감자는 따로 정한 방법으로 확인받을 수 있습니다.' },
        { q: '확인을 받았는데 마음이 바뀌면요?', a: `확인서 등본을 받았더라도 이혼신고를 하기 전까지는 이혼이 성립하지 않습니다. 신고 전에 등록기준지나 주소지의 시·구·읍·면 사무소에 이혼의사 철회서를 내면 상대방이 낸 이혼신고는 수리되지 않습니다. 아무도 신고하지 않고 ${V.reportMonths}개월이 지나면 확인은 효력을 잃습니다. 철회서는 상대방의 이혼신고보다 먼저 접수되어야 효력이 있습니다.` },
        { q: '협의이혼과 재판상 이혼은 무엇이 다른가요?', a: '협의이혼은 이혼 자체와 자녀 문제에 두 사람이 합의했을 때 쓰는 방법으로, 법원은 의사만 확인합니다. 한쪽이 이혼을 거부하거나 양육, 재산분할, 위자료에 합의가 안 되면 가정법원에 조정을 신청하거나 소송을 냅니다. 재판상 이혼은 법에 정한 이혼 사유가 있어야 하고 기간이 더 걸립니다.' },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>협의이혼 절차 한눈에 보기</h2>
${h.table(['단계', '할 일', `자녀가 있을 때 (${h.date(e.d)} 안내)`, '자녀가 없을 때'], [
  ['1. 신청과 안내', '부부가 함께 가정법원에 출석', h.date(e.d), h.date(e.d)],
  ['2. 숙려기간', '자녀가 있으면 협의서 제출, 상담 권고', `${V.waitChild}개월`, `${V.waitNoChild}개월`],
  ['3. 이혼의사 확인', '두 사람이 함께 출석', `${h.date(e.a.confirm)}부터`, `${h.date(e.b.confirm)}부터`],
  ['4. 이혼신고', '확인서 등본을 붙여 신고 (한 사람이 가도 됨)', `그날 확인받으면 ${h.date(e.a.reportBy)}까지`, `${h.date(e.b.reportBy)}까지`],
], h.src('mb836'))}
<p>실제 확인 기일은 법원이 숙려기간이 지난 뒤의 날짜로 정해 알려 줍니다. 계산기의 날짜는 가장 이른 날입니다.</p>
<h2>신청할 때 필요한 서류</h2>
<ul>
<li>협의이혼의사확인신청서 (법원 비치)</li>
<li>부부 각자의 가족관계증명서와 혼인관계증명서</li>
<li>신분증과 도장</li>
<li>미성년 자녀가 있으면 자녀의 양육과 친권자 결정에 관한 협의서와 그 사본, 또는 가정법원의 심판 정본</li>
</ul>
<p>법원마다 요구하는 서류와 접수 방법이 조금씩 다르므로 가기 전에 관할 가정법원의 안내를 확인하십시오. 증명서는 주민센터나 전자가족관계등록시스템에서 발급받습니다.</p>
<h2>미성년 자녀가 있는 경우</h2>
<p>부모는 자녀 양육 안내를 받아야 하고, 협의서에는 양육자, 양육비 부담, 면접교섭권의 행사 여부와 방법을 적어야 합니다. 협의 내용이 자녀의 복리에 반하면 법원이 보정을 명하거나 직접 정합니다. 법원은 협의한 양육비에 관해 양육비부담조서를 작성하며, 이 조서로 강제집행을 할 수 있습니다. 금액을 정할 때는 ${h.a('yangyukbi', '양육비 계산기')}의 기준표 금액을 참고하십시오.</p>
<h2>이혼신고와 그 기한</h2>
<p>이혼은 확인을 받은 때가 아니라 신고한 때 성립합니다. 확인서 등본을 받은 날부터 ${V.reportMonths}개월 안에 등본을 붙여 시·구·읍·면 사무소에 신고해야 하고, 기간이 지나면 가정법원의 확인은 효력을 잃습니다. 그러면 신청부터 다시 해야 합니다. 신고는 부부 중 한 사람이 해도 됩니다.</p>
<h2>이 절차에서 정해지지 않는 것</h2>
<p>법원은 협의이혼 절차에서 재산 문제를 심리하지 않습니다. ${h.a('jaesan-bunhal', '재산분할')}은 이혼한 날부터 ${V.divisionYears}년, ${h.a('wijaryo', '위자료')}는 ${V.tortKnowYears}년 안에 청구해야 하므로, 이혼신고 전에 합의서를 쓰고 공증을 받아 두는 것이 안전합니다. 이 페이지는 ${h.date(h.P.sources.mb836.published!)} 시행 민법과 가족관계의 등록 등에 관한 법률을 ${h.date(h.P.retrieved_at)}에 확인해 썼습니다.</p>`;
    },
  },
  en: {
    slug: 'uncontested-divorce', nav: 'Uncontested divorce steps', card: 'The end of the waiting period and the deadline to report',
    title: 'Uncontested divorce in Korea 2026: steps and waiting time',
    description: 'Uncontested divorce in Korea 2026: enter the day of the court’s guidance and whether you have a child to get the earliest confirmation date and report deadline.',
    h1: 'Uncontested divorce in Korea 2026: when can the court confirm it?',
    intro: 'An uncontested divorce in Korea (divorce by agreement) runs through court guidance, a waiting period, confirmation and a report. Enter the day of the guidance to see the dates that follow.',
    resume: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `A divorce by agreement in Korea needs the confirmation of the family court and a report to the registry. The spouses go together to the family court of their registered base or address, apply for confirmation of their intention to divorce and receive the court’s guidance. Confirmation is possible only after a waiting period counted from that day: ${V.waitChild} months when there is a child to raise, including an unborn child, and ${V.waitNoChild} month otherwise. With guidance received on ${h.date(e.d)}, the earliest confirmation is ${h.date(e.a.confirm)} with a child and ${h.date(e.b.confirm)} without. Both spouses must attend the confirmation hearing. Parents of a minor child must first file an agreement on who raises the child, child support, contact and parental authority. The divorce takes effect only when it is reported to the city, district or town office, within ${V.reportMonths} months of receiving the certificate; after that the confirmation lapses. Property division and damages are not decided in this procedure and must be agreed or claimed separately.`;
    },
    faqs: (h) => {
      const V = h.P.civil;
      return [
        { q: 'Can the waiting period be shortened or waived?', a: `Yes, where there is an urgent need to divorce, for example when domestic violence is expected to cause one spouse unbearable suffering: the family court may shorten or waive the period. A written statement with supporting material such as medical certificates or police reports is filed with the application. Otherwise the wait is ${V.waitChild} months with a child and ${V.waitNoChild} month without.` },
        { q: 'What if one spouse misses the confirmation hearing?', a: 'Courts usually set two hearing dates. If one or both spouses miss the first, they can attend the second; if they miss that too, the application is treated as withdrawn and must be made again, with a new waiting period. Koreans living abroad and persons in custody can be confirmed by special procedures.' },
        { q: 'Can I change my mind after the confirmation?', a: `Yes. The divorce does not exist until it is reported. Before a report is filed, either spouse can lodge a withdrawal of intention at the city, district or town office, and a report by the other spouse will then be refused. If nobody reports within ${V.reportMonths} months, the confirmation lapses.` },
        { q: 'Can foreign spouses use this procedure in Korea?', a: 'When one spouse is Korean, the couple can generally apply to the Korean family court, and the foreign spouse attends with a passport and translated documents. Two foreign spouses depend on the law that governs their divorce, and recognition of the Korean divorce in the home country is a separate question to check with that country’s consulate.' },
      ];
    },
    body: (h) => {
      const e = ex(h); const V = h.P.civil;
      return `
<h2>Uncontested divorce in Korea: the steps</h2>
${h.table(['Step', 'What to do', `With a child (guidance on ${h.date(e.d)})`, 'Without a child'], [
  ['1. Application and guidance', 'Both spouses attend the family court', h.date(e.d), h.date(e.d)],
  ['2. Waiting period', 'File the parenting agreement; counselling may be advised', `${V.waitChild} months`, `${V.waitNoChild} month`],
  ['3. Confirmation', 'Both spouses attend', `From ${h.date(e.a.confirm)}`, `From ${h.date(e.b.confirm)}`],
  ['4. Report of divorce', 'With the certificate; one spouse is enough', `By ${h.date(e.a.reportBy)} if confirmed that day`, `By ${h.date(e.b.reportBy)}`],
], h.src('mb836'))}
<p>The court sets the actual hearing on a date after the waiting period; the calculator gives the earliest possible day.</p>
<h2>Documents for the application</h2>
<ul>
<li>The application form for confirmation of intention to divorce (available at the court)</li>
<li>Each spouse’s family relations certificate and marriage certificate</li>
<li>Identity documents and seals</li>
<li>With a minor child: the agreement on custody and parental authority, with a copy, or an authentic copy of a family court ruling</li>
</ul>
<p>Courts differ slightly in the documents and filing arrangements they require, so check the notice of the competent family court before going. Certificates are issued by community centres or the online family relations registry.</p>
<h2>When there is a minor child</h2>
<p>The parents receive parenting guidance, and their agreement must name the parent who raises the child, the sharing of the cost and whether and how contact takes place. If the agreement runs against the child’s welfare the court orders a correction or decides itself. The court draws up a record of the agreed child support, which can be enforced. For the amount, see the table used by the ${h.a('yangyukbi', 'child support calculator')}.</p>
<h2>The report and its deadline</h2>
<p>The divorce takes effect on the report, not on the confirmation. The report, with the certificate attached, must reach the city, district or town office within ${V.reportMonths} months of receiving the certificate, failing which the court’s confirmation loses effect and the whole application starts again. One spouse can report alone.</p>
<h2>What this procedure does not settle</h2>
<p>The court does not examine money in a divorce by agreement. ${h.a('jaesan-bunhal', 'Property division')} must be claimed within ${V.divisionYears} years of the divorce and ${h.a('wijaryo', 'damages')} within ${V.tortKnowYears} years, so a written, notarised agreement before the report is the safe course. This page follows the Civil Act in force since ${h.date(h.P.sources.mb836.published!)} and the Act on Registration of Family Relations, as read on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
