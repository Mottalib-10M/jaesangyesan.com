import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, date, yesNo, champsDate, dateDe, type L } from './_kit';

/** 협의이혼 : 안내받은 날 → 숙려기간 (1개월 / 3개월) → 확인 가능일 → 신고 기한 3개월. */
export default (l: L): MiniSpec => ({
  title: T(l, '협의이혼 숙려기간·날짜 계산기', 'Uncontested divorce: waiting period and dates'),
  cta: '',
  exemple: (v) => T(l, `예: ${date(dateDe(v, 'g'), l)}에 법원에서 이혼 안내를 받은, 미성년 자녀가 ${v.child === 1 ? '있는' : '없는'} 부부`, `Example for a couple ${v.child === 1 ? 'with' : 'without'} a minor child who received the court’s guidance on ${date(dateDe(v, 'g'), l)}`),
  inputs: [
    ...champsDate(l, 'g', T(l, '법원에서 이혼 안내를 받은 날', 'Day you received the court’s divorce guidance'), T(l, '보통 신청서를 낸 날입니다', 'Usually the day you filed')),
    { id: 'child', label: T(l, '미성년 자녀(임신 중 포함)가 있나요?', 'A minor child (or a pregnancy)?'), def: 1, options: yesNo(l) },
  ],
  run: (v) => {
    const c = v.child === 1;
    const r = M.agreedDivorce(dateDe(v, 'g'), c);
    const rows: Array<[string, string]> = [
      [T(l, '숙려기간', 'Waiting period'), T(l, `${c ? P.civil.waitChild : P.civil.waitNoChild}개월`, `${c ? P.civil.waitChild : P.civil.waitNoChild} month(s)`)],
      [T(l, `그날 확인받으면 이혼신고 마지막 날 (확인서 받은 날부터 ${P.civil.reportMonths}개월)`, `If confirmed that day, last day to report (${P.civil.reportMonths} months from the certificate)`), date(r.reportBy, l)],
      [T(l, '신고하는 곳', 'Where to report'), T(l, '시·구·읍·면 사무소 (한 사람만 가도 됩니다)', 'City, district or town office (one spouse is enough)')],
    ];
    if (c) rows.push([T(l, '미리 낼 서류', 'To file beforehand'), T(l, '자녀 양육과 친권자 결정에 관한 협의서 (양육비 포함)', 'Agreement on custody, parental authority and child support')]);
    return {
      head: [T(l, '이혼의사 확인을 받을 수 있는 가장 이른 날', 'Earliest day the court can confirm the divorce'), date(r.confirm, l)],
      rows,
      note: T(l, '실제 확인 기일은 법원이 정해 알려 줍니다. 두 사람이 함께 출석해야 합니다. 가정폭력 등 급한 사정이 있으면 법원이 기간을 줄이거나 면제할 수 있습니다. 신고 기한을 넘기면 확인의 효력이 없어져 처음부터 다시 해야 합니다.', 'The court sets the actual hearing date and both spouses must attend. In urgent cases such as domestic violence the court may shorten or waive the period. If the report is late the confirmation lapses and you start again.'),
      sources: T(l, '민법 제836조, 제836조의2, 제837조; 가족관계의 등록 등에 관한 법률 제75조', 'Civil Act arts. 836, 836-2, 837; Act on Registration of Family Relations art. 75'),
    };
  },
});
