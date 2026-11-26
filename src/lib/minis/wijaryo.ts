import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, date, opts, champsDate, dateDe, X, type L } from './_kit';

/** 이혼 위자료 : 청구 기한 (3년 / 10년). 금액은 법에 정해진 표가 없음. */
export default (l: L): MiniSpec => ({
  title: T(l, '이혼 위자료 청구 기한 계산기', 'Divorce damages: claim deadline'),
  cta: '',
  exemple: (v) => T(l, `예: ${date(dateDe(v, 'k'), l)}에 이혼했거나 외도 사실을 안 경우`, `Example for a divorce, or an affair discovered, on ${date(dateDe(v, 'k'), l)}`),
  inputs: [
    { id: 'to', label: T(l, '누구에게 청구하나요?', 'Who is the claim against?'), def: 0, choisir: T(l, '청구할 상대를 고르세요', 'Choose who the claim is against'), options: opts(l, [['배우자 (이혼 위자료)', 'My spouse (divorce damages)'], ['배우자의 외도 상대방', 'The third party in the affair']]) },
    ...champsDate(l, 'k', T(l, '이혼한 날, 또는 외도 사실과 상대방을 안 날', 'Date of the divorce, or the day you learned of the affair and who it was')),
    ...champsDate(l, 'a', T(l, '마지막 외도 행위가 있었던 날', 'Date of the last act'), undefined, [X.y - 1, 3, 10]).map((c) => ({ ...c, showIf: (v: Record<string, number>) => v.to === 2 })),
  ],
  run: (v) => {
    const k = dateDe(v, 'k');
    const t = M.tortDeadlines(k, v.to === 2 ? dateDe(v, 'a') : k);
    const rows: Array<[string, string]> = [[T(l, `안 날(이혼한 날)부터 ${P.civil.tortKnowYears}년`, `${P.civil.tortKnowYears} years from the day you knew (or divorced)`), date(t.known, l)]];
    if (v.to === 2) rows.push([T(l, `행위가 있은 날부터 ${P.civil.tortMaxYears}년`, `${P.civil.tortMaxYears} years from the act`), date(t.max, l)]);
    rows.push([T(l, '금액', 'Amount'), T(l, '법에 정해진 표가 없습니다. 법원이 혼인 기간, 잘못의 정도, 재산 상태를 보고 정합니다', 'No statutory scale: the court weighs the length of the marriage, the fault and the parties’ means')],
      [T(l, '재산분할과의 관계', 'Link with property division'), T(l, '따로 계산합니다. 잘못이 있는 쪽도 재산분할은 청구할 수 있습니다', 'Separate: the spouse at fault can still claim a share of the property')]);
    return {
      head: [T(l, '위자료를 청구할 수 있는 마지막 날', 'Last day to claim damages'), date(v.to === 2 ? t.last : t.known, l)],
      rows,
      note: T(l, `법은 ‘손해와 가해자를 안 날부터 ${P.civil.tortKnowYears}년’이라고만 정합니다. 배우자에 대한 이혼 위자료는 손해가 이혼 시점에 확정된다는 대법원 판례에 따라 이혼이 성립한 날부터 세었습니다. 기한이 가깝다면 더 서두르고, 이혼 소송을 하면서 함께 청구하는 것이 보통입니다. 교통사고 등 다른 사고의 위자료는 이 페이지에서 다루지 않습니다.`, `The statute only says ${P.civil.tortKnowYears} years from knowing the damage and the person liable. For a spouse, this tool counts from the day the divorce takes effect, because the Supreme Court holds that the damage is fixed at the time of divorce. If the date is close, act earlier; the claim is usually joined to the divorce suit. Damages for accidents are not covered on this page.`),
      sources: T(l, '민법 제766조, 제806조, 제843조; 대법원 1993. 5. 27. 선고 92므143 판결', 'Civil Act arts. 766, 806, 843; Supreme Court, 27 May 1993, 92Meu143'),
    };
  },
});
