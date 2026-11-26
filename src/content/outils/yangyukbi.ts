import { defineGuide, type Helpers } from '../../lib/guide-types';

const AGES = { ko: ['0~2세', '3~5세', '6~8세', '9~11세', '12~14세', '15~18세'], en: ['0–2', '3–5', '6–8', '9–11', '12–14', '15–18'] };
const grille = (h: Helpers) => { let prev = 0; return h.P.yangyuk.rows.map((r) => { const lab = r.upTo === null ? (h.lang === 'ko' ? `${h.man(prev)} 이상` : `${h.man(prev)} or more`) : (h.lang === 'ko' ? `${h.man(prev)} 이상 ${h.man(r.upTo)} 미만` : `${h.man(prev)} to under ${h.man(r.upTo)}`); prev = r.upTo ?? prev; return [lab, ...r.avg.map((a) => h.num(a))]; }); };
const parts = (h: Helpers) => { const X = h.P.exemple.valeurs; return [[400, 0], [400, 150], [400, 250], [400, 400], [600, 250], [250, 400]].map(([b, a]) => { const r = h.M.childSupport(a * 1e4, b * 1e4, X.childAge, 1); return [h.man(b * 1e4), h.man(a * 1e4), h.won(r.avg), h.pct(r.share, 1), h.man(r.monthly)]; }); };

export default defineGuide({
  id: 'yangyukbi', group: 'ihon', order: 3, mini: 'yangyukbi',
  related: ['hyeobui-ihon', 'jaesan-bunhal', 'wijaryo'],
  sources: ['ybi', 'mb837', 'mb836'],
  ko: {
    slug: 'yangyukbi', nav: '양육비 계산기', card: '부모 소득과 자녀 나이로 보는 기준표 양육비',
    title: '양육비 계산기 2026: 양육비산정기준표로 월 금액',
    description: '양육비 계산기 2026: 부모 두 사람의 소득과 자녀 나이를 넣으면 서울가정법원 양육비산정기준표의 표준양육비와 비양육자가 낼 월 양육비를 계산합니다.',
    h1: '양육비 계산기 2026: 우리 아이 양육비는 얼마일까',
    intro: '양육비 계산기는 법원이 출발점으로 삼는 양육비산정기준표에서 금액을 찾고, 부모의 소득 비율대로 나눕니다. 두 사람의 월 소득과 자녀 나이를 넣어 보세요.',
    resume: (h) => {
      const X = h.P.exemple.valeurs; const Y = h.P.yangyuk; const r = h.M.childSupport(X.salaire2, X.salaire, X.childAge, 1);
      return `이혼하는 부모는 자녀를 누가 키울지와 양육비를 어떻게 부담할지를 협의로 정하고, 협의가 안 되면 가정법원이 정합니다. 법에는 양육비 금액이 없습니다. 법원은 서울가정법원이 공표한 양육비산정기준표를 출발점으로 삼습니다. 현재 쓰이는 표는 ${Y.version}년에 개정된 것으로, 부모의 세전 소득을 합친 금액과 자녀의 만 나이에 따라 자녀 1명당 표준양육비를 정해 두었습니다. 가장 낮은 칸은 월 ${h.won(Y.rows[0].avg[0])}, 가장 높은 칸은 ${h.won(Y.rows[Y.rows.length - 1].avg[5])}입니다. 이 표준양육비를 부모의 소득 비율로 나눈 금액 가운데 자녀를 키우지 않는 부모의 몫이 양육비입니다. 예를 들어 양육자의 월 소득이 ${h.man(X.salaire2)}, 비양육자가 ${h.man(X.salaire)}이고 자녀가 만 ${X.childAge}세이면 합산 소득 ${h.man(r.total)}에 해당하는 표준양육비는 ${h.won(r.avg)}, 비양육자의 분담 비율은 ${h.pct(r.share, 1)}여서 월 ${h.man(r.monthly)}입니다. 표는 자녀가 2명인 4인 가구를 기준으로 만든 평균이며, 법원은 자녀 수, 거주 지역, 치료비와 교육비, 부모의 재산을 보고 더하거나 줄입니다.`;
    },
    faqs: (h) => {
      const Y = h.P.yangyuk;
      return [
        { q: '양육비산정기준표 금액은 반드시 따라야 하나요?', a: '기준표는 법적 구속력이 없는 참고 자료입니다. 부모가 협의로 더 많거나 적은 금액을 정할 수 있고, 법원도 자녀의 복리를 기준으로 사정에 맞게 조정합니다. 다만 협의 금액이 기준표보다 지나치게 낮으면 협의이혼 확인 과정에서 법원이 보정을 요구할 수 있습니다. 재판에서는 기준표가 사실상 출발점이 됩니다.' },
        { q: '소득이 없는 부모도 양육비를 내야 하나요?', a: `자녀에 대한 부양의무는 소득이 없다고 사라지지 않습니다. 양육비이행관리원의 안내도 양육비를 지급하는 쪽은 소득이 없더라도 최소 부담분을 고려할 수 있다고 밝힙니다. 실무에서는 합산 소득이 가장 낮은 구간(자녀 1명당 월 ${h.won(Y.rows[0].avg[0])}부터)을 기준으로 일부를 부담시키는 경우가 많습니다. 재산과 소득 능력도 함께 봅니다.` },
        { q: '양육비는 자녀가 몇 살이 될 때까지 받나요?', a: '보통 자녀가 성년(만 19세)이 되기 전날까지로 정합니다. 기준표의 마지막 나이 구간이 15세부터 18세까지인 것도 그 때문입니다. 대학 등록금 같은 성년 이후의 비용은 부모가 따로 합의해야 하며, 합의가 없으면 양육비로 청구하기 어렵습니다. 나이 구간이 바뀌면 표준양육비도 달라지므로 금액 변경을 청구할 수 있습니다.' },
        { q: '상대방이 양육비를 주지 않으면 어떻게 하나요?', a: '협의이혼 때 법원이 작성한 양육비부담조서나 판결문이 있으면 바로 강제집행을 할 수 있습니다. 가정법원에 양육비 직접지급명령(급여에서 바로 받는 방법), 담보제공명령, 이행명령을 신청할 수 있고, 이행명령을 어기면 과태료나 감치가 가능합니다. 양육비이행관리원(1644-6621)이 상담과 추심을 무료로 돕습니다.' },
      ];
    },
    body: (h) => {
      const X = h.P.exemple.valeurs; const Y = h.P.yangyuk;
      return `
<h2>양육비 계산기가 쓰는 양육비산정기준표</h2>
<p>자녀 1명당 월 평균 양육비(원)입니다. 부모 합산 소득은 세전 기준이며 근로·사업·임대·이자소득과 정부보조금, 연금을 모두 더합니다.</p>
${h.table(['부모 합산 소득 (월)', ...AGES.ko], grille(h), `서울가정법원 ${Y.version}년 양육비산정기준표 · ${h.src('ybi', '양육비이행관리원 계산기')}에서 ${h.date(h.P.sources.ybi.retrieved)} 확인`, ['l', 'r', 'r', 'r', 'r', 'r', 'r'])}
<h2>분담 비율 계산</h2>
<p>표준양육비 × (비양육자 소득 ÷ 부모 합산 소득)이 비양육자가 낼 금액입니다. 만 ${X.childAge}세 자녀 1명의 예입니다.</p>
${h.table(['비양육자 소득', '양육자 소득', '표준양육비', '비양육자 비율', '월 양육비'], parts(h), undefined, ['r', 'r', 'r', 'r', 'r'])}
<p>양육자의 소득이 늘면 합산 소득이 올라 표준양육비도 오르지만, 비양육자의 비율은 내려갑니다. 그래서 금액이 소득에 꼭 비례하지는 않습니다.</p>
<h2>법원이 더하거나 줄이는 사정</h2>
<ul>
<li><strong>자녀 수</strong>: 표는 자녀 2명 가구 기준입니다. 자녀가 1명이면 더하고 3명 이상이면 줄입니다.</li>
<li><strong>거주 지역</strong>: 도시 지역은 더하고 농어촌 지역은 줄입니다.</li>
<li><strong>고액의 치료비·교육비</strong>: 자녀에게 꼭 필요한 비용이면 더합니다.</li>
<li><strong>부모의 재산 상황</strong>: 소득 외에 재산이 많거나 적은 사정을 반영합니다.</li>
<li><strong>비양육자의 개인회생</strong>: 절차가 진행 중이면 줄이고 끝난 뒤 다시 늘리는 것을 고려합니다.</li>
</ul>
<p>가산·감산의 구체적 비율은 기준표 해설서에 있으나 이 사이트는 그 수치를 원문으로 확인하지 못해 계산에 넣지 않았습니다. 계산기 결과는 조정 전의 금액입니다.</p>
<h2>협의이혼과 양육비부담조서</h2>
<p>미성년 자녀가 있는 부부가 협의이혼을 하려면 양육자, 양육비, 면접교섭에 관한 협의서를 가정법원에 내야 합니다. 법원은 협의한 양육비를 확인해 양육비부담조서를 만들고, 이 조서는 판결처럼 집행할 수 있습니다. 날짜 계산은 ${h.a('hyeobui-ihon', '협의이혼 절차')} 페이지에 있습니다.</p>
<h2>금액을 바꾸고 싶을 때</h2>
<p>정해진 양육비가 사정 변경으로 부당해지면 가정법원에 변경을 청구할 수 있습니다. 자녀가 자라 나이 구간이 바뀌거나 소득이 크게 달라진 경우가 대표적입니다. 법원은 감액에 신중합니다. 감액이 자녀의 복리에 미치는 영향을 먼저 보기 때문입니다. 재산을 나누는 문제는 ${h.a('jaesan-bunhal', '재산분할')}에서 따로 다룹니다.</p>`;
    },
  },
  en: {
    slug: 'child-support', nav: 'Child support calculator', card: 'The court table amount from both incomes and the child’s age',
    title: 'Child support Korea 2026: family court table calculator',
    description: 'Child support in Korea 2026: enter both parents’ incomes and the child’s age to read the Seoul Family Court table and get the monthly share of the other parent.',
    h1: 'Child support in Korea 2026: how much for my child?',
    intro: 'Child support in Korea starts from a table published by the Seoul Family Court. Enter both parents’ monthly incomes and the child’s age to read the table and split the amount by income.',
    resume: (h) => {
      const X = h.P.exemple.valeurs; const Y = h.P.yangyuk; const r = h.M.childSupport(X.salaire2, X.salaire, X.childAge, 1);
      return `Divorcing parents in Korea agree who raises the child and how the cost is shared; failing agreement the family court decides. No statute fixes an amount. Courts start from the child support calculation table published by the Seoul Family Court. The table in use, revised in ${Y.version}, gives a standard monthly cost per child by the parents’ combined gross income and the child’s age, from ${h.won(Y.rows[0].avg[0])} in the lowest cell to ${h.won(Y.rows[Y.rows.length - 1].avg[5])} in the highest. That standard cost is split between the parents in proportion to their incomes, and the share of the parent who does not raise the child is the support to pay. With a custodial parent earning ${h.man(X.salaire2)} a month, the other parent ${h.man(X.salaire)} and a child aged ${X.childAge}, the combined income of ${h.man(r.total)} gives a standard cost of ${h.won(r.avg)}; the non-custodial share is ${h.pct(r.share, 1)}, or ${h.man(r.monthly)} a month. The table is an average for a four-person household with two children, and courts adjust it for the number of children, where they live, medical and education costs and the parents’ assets.`;
    },
    faqs: (h) => {
      const Y = h.P.yangyuk;
      return [
        { q: 'Is the court table binding?', a: 'No. It is a reference without legal force: parents may agree a higher or lower amount, and a court adjusts it to the case with the child’s welfare as the test. An agreed amount far below the table can lead the court to ask for a correction when confirming a divorce by agreement, and in litigation the table is the practical starting point.' },
        { q: 'Does a parent with no income still pay?', a: `The duty to support a child does not end with a loss of income. The Child Support Agency states that a minimum share can be considered for the paying parent even without income; in practice courts often start from the lowest income band, where the standard cost begins at ${h.won(Y.rows[0].avg[0])} a month per child, and also look at assets and earning capacity.` },
        { q: 'Until what age is support paid?', a: 'Normally until the day before the child reaches majority at 19, which is why the last age band of the table runs from 15 to 18. Costs after majority, such as university fees, need a separate agreement. When the child moves into a higher age band the standard cost changes, and a parent can ask for the amount to be revised.' },
        { q: 'What if the other parent does not pay?', a: 'A support record drawn up by the court on a divorce by agreement, or a judgment, can be enforced directly. The family court can order payment straight from the debtor’s salary, order security or issue a compliance order backed by a fine or detention. The Child Support Agency (1644-6621) gives free advice and help with collection.' },
      ];
    },
    body: (h) => {
      const X = h.P.exemple.valeurs; const Y = h.P.yangyuk;
      return `
<h2>Child support in Korea: the court table</h2>
<p>Average monthly cost per child, in won. Combined income is gross and includes earnings, business, rental and interest income, state benefits and pensions.</p>
${h.table(['Parents’ combined income (month)', ...AGES.en], grille(h), `Seoul Family Court ${Y.version} table, as applied by the ${h.src('ybi', 'Child Support Agency calculator')}, read on ${h.date(h.P.sources.ybi.retrieved)}`, ['l', 'r', 'r', 'r', 'r', 'r', 'r'])}
<h2>Splitting the cost by income</h2>
<p>Standard cost × (non-custodial income ÷ combined income) is what the non-custodial parent pays. Example for one child aged ${X.childAge}.</p>
${h.table(['Non-custodial income', 'Custodial income', 'Standard cost', 'Non-custodial share', 'Monthly support'], parts(h), undefined, ['r', 'r', 'r', 'r', 'r'])}
<p>When the custodial parent earns more, the combined income and the standard cost rise but the other parent’s share falls, so the amount does not move in step with income.</p>
<h2>What the court adds or takes off</h2>
<ul>
<li><strong>Number of children</strong>: the table assumes two; one child increases the amount, three or more reduce it.</li>
<li><strong>Where the child lives</strong>: more in urban areas, less in rural ones.</li>
<li><strong>High medical or education costs</strong> that the child needs.</li>
<li><strong>The parents’ assets</strong>, beyond income.</li>
<li><strong>Personal rehabilitation of the paying parent</strong>: less while the procedure runs, more again afterwards.</li>
</ul>
<p>The percentages for these adjustments are in the commentary to the table; this site could not read them in the original and leaves them out. The calculator shows the amount before adjustment.</p>
<h2>Divorce by agreement and the support record</h2>
<p>A couple with a minor child must file an agreement on custody, support and contact before the family court confirms a divorce by agreement. The court records the agreed support in a document that can be enforced like a judgment. The dates are computed on the ${h.a('hyeobui-ihon', 'uncontested divorce')} page.</p>
<h2>Changing the amount later</h2>
<p>Support that has become unfair through a change of circumstances can be revised by the family court, typically when the child moves into a higher age band or an income changes sharply. Courts are cautious about reductions, looking first at the effect on the child. Sharing the couple’s assets is a separate matter, covered under ${h.a('jaesan-bunhal', 'property division')}.</p>`;
    },
  },
});
