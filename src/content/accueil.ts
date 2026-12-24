/**
 * Accueil (page pilier) : quel impôt, quelle démarche, quelle échéance après un décès, un don, un achat ou une vente
 * de logement, un divorce. Tous les chiffres viennent de params-2026.json via h.P ou du moteur via h.M.
 */
import type { Helpers, FAQ } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';

interface Home {
  title: string; description: string; h1: string; intro: (h: Helpers) => string; mini: string;
  resume: (h: Helpers) => string; faqs: (h: Helpers) => FAQ[]; body: (h: Helpers) => string; sources: SourceKey[];
}
const p0 = (h: Helpers, x: number, d = 0) => h.pct(x, d);
const bareme = (h: Helpers) => { let prev = 0; return h.P.sj.bareme.map((t) => { const r = [t.upTo === null ? (h.lang === 'ko' ? `${h.man(prev)} 초과` : `Over ${h.man(prev)}`) : (h.lang === 'ko' ? `${h.man(t.upTo)} 이하` : `Up to ${h.man(t.upTo)}`), p0(h, t.rate), h.man(h.M.marginal(t.upTo ?? prev + 1, h.P.sj.bareme).deduct)]; prev = t.upTo ?? prev; return r; }); };
const exemple = (h: Helpers) => {
  const X = h.P.exemple.valeurs;
  return {
    X,
    inh: h.M.inheritance({ assets: X.assets, fin: X.fin, debts: X.debts, funeral: 0, spouse: true, spouseGets: X.spGets, children: X.children }),
    js: h.M.jaesanse(X.gongsi, true),
    acq: h.M.acquisition({ price: X.home, homesAfter: 1 }),
    cgt: h.M.cgt({ buy: X.buy, sell: X.sell, holdY: X.holdY, liveY: X.holdY, homes: 1 }),
    death: h.M.mkDate(X.y, X.m, X.d),
  };
};

export const HOME: Record<'ko' | 'en', Home> = {
  ko: {
    title: '재산 세금 계산기 2026: 상속세·증여세·양도세',
    description: '재산 세금 계산기 2026: 상속세, 증여세, 양도소득세, 취득세, 재산세, 종합부동산세와 상속포기·유류분·재산분할 기한을 시행 중인 법 조문대로 계산합니다.',
    h1: '재산 세금 계산기 2026: 상속·증여·집·이혼',
    intro: () => '재산 세금 계산기로 지금 겪는 일에 맞는 세금과 기한을 찾으세요. 가족이 돌아가셨을 때, 재산을 주고받을 때, 집을 사고팔 때, 이혼할 때 내야 할 돈과 마지막 날을 알려 드립니다.',
    mini: 'gilchatgi',
    sources: ['sj26', 'sj18', 'sj53', 'sj67', 'so89', 'so95', 'js11', 'js110', 'js111b', 'jb8', 'mb1019', 'mb1112', 'mb839', 'mb836'],
    resume: (h) => {
      const e = exemple(h); const S = h.P.sj; const V = h.P.civil;
      return `재산이 가족 사이에서 움직일 때 세금과 기한은 일마다 다릅니다. 가족이 돌아가시면 사망 사실을 안 날부터 ${V.optMonths}개월 안에 상속을 받을지, 포기할지, 한정승인을 할지 정하고, 상속세는 사망한 달의 말일부터 ${S.inheritMonths}개월 안에 신고합니다. 상속세와 증여세는 같은 세율표를 써서 과세표준 ${h.man(S.bareme[0].upTo!)}까지 ${p0(h, S.bareme[0].rate)}, ${h.man(S.bareme[3].upTo!)}을 넘으면 ${p0(h, S.bareme[4].rate)}입니다. 예를 들어 재산 ${h.man(e.X.assets)}, 빚 ${h.man(e.X.debts)}을 남기고 배우자와 자녀 ${e.X.children}명이 상속하면 과세표준은 ${h.man(e.inh.base)}, 기한 안에 신고할 때 낼 상속세는 ${h.man(e.inh.due)}입니다. 증여는 받은 달의 말일부터 ${S.giftMonths}개월 안에 신고하고, 성인 자녀는 부모에게서 10년 동안 ${h.man(S.gift.ascAdult)}까지 세금 없이 받습니다. 집은 살 때 취득세, 가지고 있는 동안 해마다 재산세와 종합부동산세, 팔 때 양도소득세를 냅니다. 이혼 뒤 재산분할은 ${V.divisionYears}년 안에 청구해야 합니다. 이 사이트는 ${h.date(h.P.retrieved_at)}에 확인한 시행 중인 법만 계산에 넣습니다.`;
    },
    faqs: (h) => {
      const S = h.P.sj; const V = h.P.civil;
      return [
        { q: '부모님이 돌아가셨는데 무엇부터 해야 하나요?', a: `먼저 빚과 재산을 확인하세요. 주민센터나 정부24에서 안심상속 원스톱 서비스를 신청하면 예금, 대출, 부동산, 세금 체납을 한 번에 조회할 수 있습니다. 빚이 더 많으면 사망 사실을 안 날부터 ${V.optMonths}개월 안에 가정법원에 상속포기나 한정승인을 신고해야 합니다. 재산이 더 많으면 사망한 달의 말일부터 ${S.inheritMonths}개월 안에 상속세를 신고합니다.` },
        { q: '상속세와 증여세는 세율이 다른가요?', a: `세율표는 같습니다. ${p0(h, S.bareme[0].rate)}에서 ${p0(h, S.bareme[4].rate)}까지 다섯 구간입니다. 다른 것은 공제입니다. 상속세는 일괄공제 ${h.man(S.lump)}과 배우자 공제 최소 ${h.man(S.spouseMin)}을 빼고 시작하고, 증여세는 관계에 따라 10년 동안 ${h.man(S.gift.spouse)}(배우자) 또는 ${h.man(S.gift.ascAdult)}(성인 자녀)을 뺍니다. 그래서 같은 금액이라도 상속으로 받을 때와 증여로 받을 때 세금이 크게 달라질 수 있습니다.` },
        { q: '2026년 세제개편안의 숫자도 계산에 들어가 있나요?', a: `아니요. 개정 법률은 2026년 12월 22일 공포되어 2027년 1월 1일부터 시행합니다. 바뀌는 내용은 종합부동산세와 양도소득세 페이지에 적었습니다. 다만 세액을 확정하는 데 필요한 시행령이 2026년 12월 24일 현재 공포되지 않아, 계산기는 2026년 규정으로 계산합니다. 상속세와 증여세의 세율은 바뀌지 않았습니다.` },
        { q: '계산 결과를 그대로 신고에 써도 되나요?', a: '참고용 추정으로만 쓰십시오. 부동산 평가 방법, 사전증여 내역, 감면 요건에 따라 실제 세액은 달라집니다. 신고서는 국세청 홈택스나 위택스에서 직접 작성하거나 세무사에게 맡기고, 상속·이혼 절차는 가정법원 민원실이나 대한법률구조공단(국번 없이 132)에 확인하십시오.' },
        { q: '세금을 내는 곳은 어디인가요?', a: '상속세, 증여세, 양도소득세, 종합부동산세는 국세라서 세무서(홈택스)에 신고하고 냅니다. 취득세와 재산세는 지방세라서 집이 있는 시·군·구청(위택스)에 냅니다. 상속포기, 한정승인, 협의이혼 확인, 재산분할과 양육비 심판은 가정법원이 맡습니다. 같은 일이라도 세금과 절차의 창구가 다르니 기한을 따로 챙겨야 합니다.' },
        { q: '입력한 재산 금액이 어딘가에 저장되나요?', a: '저장되지 않습니다. 계산은 모두 지금 쓰는 브라우저 안에서 이루어지고, 금액은 서버로 전송되지 않습니다. 회원가입이 없고 이름이나 주민등록번호를 묻지 않습니다. 공유 링크를 만들면 숫자가 주소에 담기므로 원하는 사람에게만 보내십시오. 브라우저 창을 닫으면 입력한 내용은 어디에도 남지 않습니다.' },
      ];
    },
    body: (h) => {
      const e = exemple(h); const S = h.P.sj; const V = h.P.civil; const C = h.P.cgt; const B = h.P.jb;
      return `
<h2>재산 세금 계산기가 답하는 다섯 가지 일</h2>
<p>세금은 재산이 움직이는 순간에 생깁니다. 물려받을 때, 미리 줄 때, 살 때, 가지고 있을 때, 팔 때입니다. 여기에 상속과 이혼이라는 가족의 일이 겹치면 세법과 민법의 기한이 한꺼번에 돌아가기 시작합니다. 아래 표는 일마다 무엇을 언제까지 해야 하는지 모은 것입니다.</p>
${h.table(['일', '해야 할 것', '기한', '계산기'], [
  ['가족의 사망', '상속포기 또는 한정승인', `사망 사실을 안 날부터 ${V.optMonths}개월`, h.a('sangsok-pogi', '상속포기')],
  ['가족의 사망', '상속세 신고·납부', `사망한 달의 말일부터 ${S.inheritMonths}개월`, h.a('sangsokse', '상속세')],
  ['유언으로 몫이 없을 때', '유류분 청구', `안 날부터 ${V.forcedKnowYears}년, 사망 후 ${V.forcedMaxYears}년`, h.a('yuryubun', '유류분')],
  ['재산을 받음', '증여세 신고·납부', `받은 달의 말일부터 ${S.giftMonths}개월`, h.a('jeungyeose', '증여세')],
  ['집을 삼', '취득세 신고·납부', '잔금일부터 60일', h.a('chwideukse', '취득세')],
  ['집을 가지고 있음', '재산세', '7월 16~31일, 9월 16~30일', h.a('jaesanse', '재산세')],
  ['집을 가지고 있음', '종합부동산세', '12월 1~15일', h.a('jongbuse', '종합부동산세')],
  ['집을 팖', '양도소득세 신고·납부', '판 달의 말일부터 2개월', h.a('yangdo-sodeukse', '양도소득세')],
  ['이혼', '재산분할 청구', `이혼한 날부터 ${V.divisionYears}년`, h.a('jaesan-bunhal', '재산분할')],
])}
<h2>상속세와 증여세: 같은 세율표, 다른 공제</h2>
<p>상속세와 증여세는 공제를 뺀 과세표준에 아래 세율을 적용합니다. 세액은 과세표준에 구간 세율을 곱하고 누진공제액을 뺀 금액입니다.</p>
${h.table(['과세표준', '세율', '누진공제액'], bareme(h), `${h.src('sj26')}, ${h.date(h.P.sources.sj26.published!)} 시행`, ['l', 'r', 'r'])}
<p>상속세는 공제가 큽니다. 자녀가 있으면 일괄공제 ${h.man(S.lump)}, 배우자가 있으면 배우자 공제 최소 ${h.man(S.spouseMin)}(최대 ${h.man(S.spouseMax)})을 뺍니다. 그래서 배우자와 자녀가 함께 상속받는 경우 재산이 ${h.man(S.lump + S.spouseMin)} 이하면 상속세가 없는 것이 보통입니다. 증여세는 공제가 작습니다. 배우자에게서는 10년 동안 ${h.man(S.gift.spouse)}, 부모에게서는 성인 ${h.man(S.gift.ascAdult)}·미성년자 ${h.man(S.gift.ascMinor)}, 그 밖의 친족에게서는 ${h.man(S.gift.otherKin)}까지입니다. 혼인이나 출산 때는 ${h.man(S.gift.marriage)}을 더 뺍니다.</p>
<h2>예: 서울의 한 가족</h2>
<p>이 사이트의 계산기는 같은 가족을 예로 씁니다. 아버지가 ${h.date(e.death)}에 돌아가셨고 어머니와 성인 자녀 ${e.X.children}명이 남았습니다. 남긴 것은 아파트 한 채(시가 ${h.man(e.X.home)}, 공시가격 ${h.man(e.X.gongsi)})와 예금 ${h.man(e.X.fin)}, 빚 ${h.man(e.X.debts)}입니다.</p>
<ul>
<li><strong>상속세</strong>: 과세가액 ${h.man(e.inh.value)}에서 공제 ${h.man(e.inh.deductions)}을 빼면 과세표준 ${h.man(e.inh.base)}, 낼 세금은 ${h.man(e.inh.due)}입니다. 신고기한은 ${h.date(h.M.endOfMonthPlus(e.death, S.inheritMonths))}입니다.</li>
<li><strong>상속포기·한정승인</strong>: 빚이 재산보다 많았다면 ${h.date(h.M.optionDeadline(e.death))}까지 가정법원에 신고해야 했습니다.</li>
<li><strong>재산세</strong>: 이 아파트가 세대의 유일한 집이라면 한 해 ${h.man(e.js.total)}(도시지역분과 지방교육세 포함)입니다. 공시가격이 ${h.man(B.dedOne)} 이하라 1세대 1주택자는 종합부동산세를 내지 않습니다.</li>
<li><strong>양도소득세</strong>: 나중에 ${h.man(e.X.buy)}에 산 집을 ${h.man(e.X.sell)}에 판다면, ${h.man(C.exemptPrice)}까지는 1세대 1주택 비과세이고 넘는 부분만 과세되어 ${h.man(e.cgt.total)}(지방소득세 포함)입니다.</li>
<li><strong>취득세</strong>: 같은 값 ${h.man(e.X.home)}의 집을 새로 사는 사람은 취득세 ${h.man(e.acq.tax)}에 지방교육세 ${h.man(e.acq.edu)}을 냅니다.</li>
</ul>
<h2>시행 중인 법과 아직 법이 아닌 것</h2>
<p>이 사이트의 숫자는 모두 ${h.date(h.P.retrieved_at)}에 국가법령정보센터에서 읽은 시행 중인 조문에서 왔습니다. 2026년 12월 22일 공포된 세법 개정은 2027년부터 적용되며 아직 계산에는 들어 있지 않습니다. 내용은 ${h.a('jongbuse', '종합부동산세')}와 ${h.a('yangdo-sodeukse', '양도소득세')} 페이지에 있습니다. 날짜가 정해진 변화는 다음과 같습니다.</p>
<ul>
<li>조정대상지역 다주택자의 양도소득세 중과 배제는 ${h.date(C.surcharge.suspendedUntil)}까지 판 집에 적용되었습니다. 그 뒤에 파는 집은 세율이 ${p0(h, C.surcharge.two)}포인트(3주택 이상 ${p0(h, C.surcharge.three)}포인트) 더해집니다. 2027년 1월 1일 이후 신고분부터는 시행령으로 정하는 주택에 5%포인트(3주택 이상 10%포인트)가 적용됩니다.</li>
<li>1세대 1주택 재산세 특례세율은 ${h.date(h.P.js.oneUntil)}까지 성립한 납세의무에만 적용됩니다. 재산세 납세의무는 매년 6월 1일에 성립하므로, 법이 연장되지 않으면 2027년분부터는 표준세율로 돌아갑니다.</li>
<li>1세대 1주택의 재산세 공정시장가액비율(${p0(h, h.P.js.ratioOne[0].rate)}~${p0(h, h.P.js.ratioOne[2].rate)})은 ${h.P.js.ratioOneYear}년에 성립하는 재산세에만 정해져 있습니다.</li>
<li>유류분을 돈으로 돌려받는 규정은 2026년 3월 17일 이후 개시된 상속부터 적용됩니다. 형제자매는 2024년 4월 25일 헌법재판소 결정 이후 유류분 권리자가 아닙니다.</li>
</ul>
<h2>이혼할 때 정해야 하는 것</h2>
<p>협의이혼은 가정법원에서 안내를 받은 날부터 숙려기간(미성년 자녀가 있으면 ${V.waitChild}개월, 없으면 ${V.waitNoChild}개월)이 지나야 확인을 받을 수 있고, 확인서를 받은 날부터 ${V.reportMonths}개월 안에 신고해야 합니다. ${h.a('hyeobui-ihon', '협의이혼 절차')}에서 날짜를 계산할 수 있습니다. 돈 문제는 셋으로 나뉩니다. ${h.a('jaesan-bunhal', '재산분할')}은 혼인 중 함께 모은 재산을 기여도에 따라 나누는 것이고 법이 정한 비율은 없습니다. ${h.a('yangyukbi', '양육비')}는 법원의 양육비산정기준표를 출발점으로 삼습니다. ${h.a('wijaryo', '위자료')}는 혼인을 깨뜨린 잘못에 대한 배상으로, 재산분할과 따로 정합니다.</p>
<h2>주식 세금</h2>
<p>주식을 팔거나 배당을 받을 때의 세금은 ${h.a('jusik-segeum', '주식 세금 계산기')}에 모았습니다. 해외주식은 한 해 차익에서 ${h.man(h.P.stock.deduction)}을 뺀 금액에 세금이 붙고, 국내 상장주식은 대주주가 아니면 증권거래세만 냅니다.</p>
<h2>계산기를 읽는 법</h2>
<p>모든 계산기는 처음에 위 가족의 숫자로 예시 결과를 보여 줍니다. 숫자를 바꾸면 바로 내 결과가 나옵니다. 결과 아래 '출처'를 펼치면 근거 조문이 있고, 페이지 맨 아래에 조문 링크와 확인한 날짜가 있습니다. 계산 순서와 어림한 부분은 ${h.a('method', '계산 방식과 출처')}에 적었습니다.</p>`;
    },
  },
  en: {
    title: 'Korean wealth tax calculators 2026: inheritance, gifts',
    description: 'Korean wealth tax calculators for 2026: inheritance, gift, capital gains, acquisition, property and holding taxes, plus inheritance and divorce deadlines.',
    h1: 'Korean wealth tax calculators 2026: inheritance, gifts, home, divorce',
    intro: () => 'These Korean wealth tax calculators give the amount due and the last day to act when a relative dies, when assets are given, when a home is bought, held or sold, and when a marriage ends.',
    mini: 'gilchatgi',
    sources: ['sj26', 'sj18', 'sj53', 'sj67', 'so89', 'so95', 'js11', 'js110', 'js111b', 'jb8', 'mb1019', 'mb1112', 'mb839', 'mb836'],
    resume: (h) => {
      const e = exemple(h); const S = h.P.sj; const V = h.P.civil;
      return `In South Korea each event that moves family wealth has its own tax and its own clock. After a death, heirs have ${V.optMonths} months from the day they learn of it to accept, renounce or limit the inheritance, and inheritance tax is filed within ${S.inheritMonths} months of the end of the month of death. Inheritance and gift tax share one schedule: ${p0(h, S.bareme[0].rate)} on a tax base up to ${h.man(S.bareme[0].upTo!)}, rising to ${p0(h, S.bareme[4].rate)} above ${h.man(S.bareme[3].upTo!)}. For an estate of ${h.man(e.X.assets)} with ${h.man(e.X.debts)} of debt passing to a spouse and ${e.X.children} children, the tax base is ${h.man(e.inh.base)} and the tax due, filed on time, is ${h.man(e.inh.due)}. A gift is declared within ${S.giftMonths} months of the end of the month it was received, and an adult child can receive ${h.man(S.gift.ascAdult)} from parents tax-free every ten years. A home bears acquisition tax when bought, property tax and holding tax every year, and capital gains tax when sold. After a divorce, a property division must be claimed within ${V.divisionYears} years. Every figure here comes from the law in force as read on ${h.date(h.P.retrieved_at)}.`;
    },
    faqs: (h) => {
      const S = h.P.sj; const V = h.P.civil;
      return [
        { q: 'A parent has died in Korea: what comes first?', a: `Find out what was owned and owed. The one-stop inheritance inquiry, requested at a community centre or on Government24, lists bank accounts, loans, real estate and unpaid taxes in one go. If debts exceed assets, file a renunciation or a qualified acceptance with the family court within ${V.optMonths} months of learning of the death. If assets exceed debts, the inheritance tax return is due within ${S.inheritMonths} months of the end of the month of death.` },
        { q: 'Do inheritance tax and gift tax use different rates in Korea?', a: `No, the schedule is the same: five brackets from ${p0(h, S.bareme[0].rate)} to ${p0(h, S.bareme[4].rate)}. The deductions differ. Inheritance tax starts after a lump-sum deduction of ${h.man(S.lump)} and a spouse deduction of at least ${h.man(S.spouseMin)}; gift tax allows ${h.man(S.gift.spouse)} between spouses and ${h.man(S.gift.ascAdult)} from parents to an adult child, each per ten years.` },
        { q: 'Are the 2026 tax reform proposals included in the results?', a: `No. The amending acts were promulgated on 22 December 2026 and take effect on 1 January 2027. The holding tax and capital gains tax pages set out what changes. The decrees needed to work out the tax had not been promulgated on 24 December 2026, so the calculators apply the 2026 rules. Inheritance and gift tax rates did not change.` },
        { q: 'Can I file with the figure a calculator gives me?', a: 'Treat it as an estimate. The valuation of real estate, earlier gifts and the conditions for reliefs all change the real amount. File through Hometax or Wetax yourself or through a certified tax accountant, and check inheritance and divorce procedures with the family court help desk or the Korea Legal Aid Corporation (dial 132).' },
        { q: 'Where is each tax paid?', a: 'Inheritance, gift, capital gains and holding taxes are national taxes, filed with the tax office through Hometax. Acquisition tax and property tax are local taxes, paid to the city or district office where the home stands, through Wetax. Renunciation, qualified acceptance, confirmation of a divorce by agreement, property division and child support go through the family court. Tax and procedure have separate counters and separate deadlines.' },
        { q: 'Are the amounts I type stored anywhere?', a: 'No. The calculation runs in the browser you are using and nothing is sent to a server. There is no account and no name or registration number is asked. A share link carries your figures in the address, so send it only to people you choose.' },
      ];
    },
    body: (h) => {
      const e = exemple(h); const S = h.P.sj; const V = h.P.civil; const C = h.P.cgt; const B = h.P.jb;
      return `
<h2>What the Korean wealth tax calculators cover</h2>
<p>Tax arises when wealth moves: when it is inherited, given, bought, held or sold. When a death or a divorce is involved, the deadlines of the tax acts and of the Civil Act start running together. The table lists what must be done, by when, for each event.</p>
${h.table(['Event', 'What to do', 'Deadline', 'Calculator'], [
  ['A death', 'Renounce or limit the inheritance', `${V.optMonths} months from learning of the death`, h.a('sangsok-pogi', 'Renunciation')],
  ['A death', 'File and pay inheritance tax', `${S.inheritMonths} months from the end of the month of death`, h.a('sangsokse', 'Inheritance tax')],
  ['Cut out by a will', 'Claim the forced share', `${V.forcedKnowYears} year from knowing, ${V.forcedMaxYears} years from the death`, h.a('yuryubun', 'Forced share')],
  ['Receiving a gift', 'File and pay gift tax', `${S.giftMonths} months from the end of the month of the gift`, h.a('jeungyeose', 'Gift tax')],
  ['Buying a home', 'File and pay acquisition tax', '60 days from the balance payment', h.a('chwideukse', 'Acquisition tax')],
  ['Owning a home', 'Property tax', '16–31 July and 16–30 September', h.a('jaesanse', 'Property tax')],
  ['Owning a home', 'Holding tax', '1–15 December', h.a('jongbuse', 'Holding tax')],
  ['Selling a home', 'File and pay capital gains tax', '2 months from the end of the month of sale', h.a('yangdo-sodeukse', 'Capital gains tax')],
  ['Divorce', 'Claim a property division', `${V.divisionYears} years from the divorce`, h.a('jaesan-bunhal', 'Property division')],
])}
<h2>Inheritance and gift tax: one schedule, different deductions</h2>
<p>Both taxes apply the schedule below to the tax base left after deductions. The tax is the base times the bracket rate, less the progressive deduction.</p>
${h.table(['Tax base', 'Rate', 'Progressive deduction'], bareme(h), `${h.src('sj26')}, version in force since ${h.date(h.P.sources.sj26.published!)}`, ['l', 'r', 'r'])}
<p>Inheritance tax has large deductions: a lump sum of ${h.man(S.lump)} when there are children, and for a surviving spouse at least ${h.man(S.spouseMin)} and at most ${h.man(S.spouseMax)}. An estate of up to ${h.man(S.lump + S.spouseMin)} passing to a spouse and children therefore usually bears no tax. Gift tax deductions are smaller: ${h.man(S.gift.spouse)} between spouses, ${h.man(S.gift.ascAdult)} from parents to an adult child (${h.man(S.gift.ascMinor)} to a minor) and ${h.man(S.gift.otherKin)} from other relatives, each per ten years, plus ${h.man(S.gift.marriage)} on marriage or the birth of a child.</p>
<h2>The example family used across the site</h2>
<p>Every calculator opens on the same Seoul family. The father died on ${h.date(e.death)}, leaving his wife and ${e.X.children} adult children, one flat (market value ${h.man(e.X.home)}, official price ${h.man(e.X.gongsi)}), ${h.man(e.X.fin)} of savings and ${h.man(e.X.debts)} of debt.</p>
<ul>
<li><strong>Inheritance tax</strong>: a taxable estate of ${h.man(e.inh.value)} less deductions of ${h.man(e.inh.deductions)} leaves a base of ${h.man(e.inh.base)} and ${h.man(e.inh.due)} to pay, with a filing deadline of ${h.date(h.M.endOfMonthPlus(e.death, S.inheritMonths))}.</li>
<li><strong>Renunciation or qualified acceptance</strong>: had the debts exceeded the assets, the filing was due at the family court by ${h.date(h.M.optionDeadline(e.death))}.</li>
<li><strong>Property tax</strong>: as the household’s only home, the flat costs ${h.man(e.js.total)} a year, urban levy and education tax included. With an official price not above ${h.man(B.dedOne)}, a single-home owner pays no holding tax.</li>
<li><strong>Capital gains tax</strong>: if a home bought for ${h.man(e.X.buy)} is later sold for ${h.man(e.X.sell)}, the gain is exempt up to a price of ${h.man(C.exemptPrice)} and only the share above it is taxed: ${h.man(e.cgt.total)}, local income tax included.</li>
<li><strong>Acquisition tax</strong>: a buyer paying ${h.man(e.X.home)} for such a home owes ${h.man(e.acq.tax)} plus ${h.man(e.acq.edu)} of local education tax.</li>
</ul>
<h2>Law in force, and what is not law yet</h2>
<p>All figures come from provisions in force, read on the National Law Information Center on ${h.date(h.P.retrieved_at)}. The tax amendments promulgated on 22 December 2026 apply from 2027 and are not yet in the calculations; the ${h.a('jongbuse', 'holding tax')} and ${h.a('yangdo-sodeukse', 'capital gains tax')} pages describe them. Changes that already have a date:</p>
<ul>
<li>The suspension of the capital gains surcharge for owners of several homes in designated adjustment areas covered sales up to ${h.date(C.surcharge.suspendedUntil)}. Later sales bear ${p0(h, C.surcharge.two)} extra points (${p0(h, C.surcharge.three)} with three or more homes). For homes to be defined by decree, returns filed from 1 January 2027 use 5 points (10 with three or more).</li>
<li>The reduced property tax rates for a household’s only home apply to liabilities arising up to ${h.date(h.P.js.oneUntil)}. Property tax liability arises on 1 June each year, so unless the law is extended the standard rates return for 2027.</li>
<li>The lower fair market value ratio for a single home (${p0(h, h.P.js.ratioOne[0].rate)} to ${p0(h, h.P.js.ratioOne[2].rate)}) is set only for property tax arising in ${h.P.js.ratioOneYear}.</li>
<li>The forced share is now paid in money for successions opened from 17 March 2026, and siblings have had no forced share since the Constitutional Court’s decision of 25 April 2024.</li>
</ul>
<h2>What a divorce requires you to settle</h2>
<p>A divorce by agreement can be confirmed by the family court only after a waiting period counted from the day of the court’s guidance: ${V.waitChild} months with a minor child, ${V.waitNoChild} month without. The divorce must then be reported within ${V.reportMonths} months of the certificate; ${h.a('hyeobui-ihon', 'the uncontested divorce page')} computes the dates. Money splits into three questions. ${h.a('jaesan-bunhal', 'Property division')} shares what was built up during the marriage according to each spouse’s contribution, with no statutory rate. ${h.a('yangyukbi', 'Child support')} starts from the court’s published table. ${h.a('wijaryo', 'Damages')} compensate the fault that ended the marriage and are decided apart from the division.</p>
<h2>Tax on shares</h2>
<p>Taxes on selling shares and on dividends are gathered in ${h.a('jusik-segeum', 'the stock tax calculator')}. Gains on foreign shares are taxed above ${h.man(h.P.stock.deduction)} a year; listed Korean shares bear only the transaction tax unless the seller is a major shareholder.</p>
<h2>How to read a calculator</h2>
<p>Each calculator first shows an example with the family above; change any figure and your own result appears at once. Open “Sources” under the result for the articles applied, and see the foot of the page for links to each article and the date it was read. The order of each calculation and its approximations are set out in ${h.a('method', 'method and sources')}.</p>`;
    },
  },
};
