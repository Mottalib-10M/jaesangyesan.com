import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, won, date, yesNo, opts, champsDate, dateDe, X, type L } from './_kit';

/** 상속포기 : 3개월 기한, 포기한 뒤 빚이 누구에게 넘어가는지, 법원 수수료. */
export default (l: L): MiniSpec => ({
  title: T(l, '상속포기 기한·다음 상속인 계산기', 'Renunciation deadline and next heirs'),
  cta: '',
  exemple: (v) => T(l, `예: ${date(dateDe(v, 'k'), l)}에 사망 사실을 안 가족(배우자와 자녀 ${v.children}명)`, `Example for a family (spouse and ${v.children} children) who learned of the death on ${date(dateDe(v, 'k'), l)}`),
  inputs: [
    ...champsDate(l, 'k', T(l, '사망 사실을 안 날', 'Day you learned of the death'), T(l, '보통은 돌아가신 날입니다', 'Usually the day of death')),
    { id: 'who', label: T(l, '누가 포기하나요?', 'Who renounces?'), def: 0, choisir: T(l, '누가 포기하는지 고르세요', 'Choose who renounces'), options: opts(l, [['자녀 중 나 혼자', 'Only me, one of the children'], ['자녀 모두', 'All the children'], ['배우자와 자녀 모두', 'The spouse and all the children']]) },
    { id: 'sp', label: T(l, '고인의 배우자가 살아 있나요?', 'Is the deceased’s spouse alive?'), def: 1, options: yesNo(l) },
    { id: 'children', label: T(l, '고인의 자녀 수', 'Children of the deceased'), def: X.children, max: 20 },
    { id: 'gc', label: T(l, '고인의 손자녀 수', 'Grandchildren of the deceased'), def: 0, max: 50, avance: true },
    { id: 'parents', label: T(l, '살아 계신 고인의 부모 수', 'Living parents of the deceased'), def: 0, max: 2, avance: true },
    { id: 'sib', label: T(l, '고인의 형제자매 수', 'Siblings of the deceased'), def: 0, max: 20, avance: true },
    { id: 'n', label: T(l, '함께 신고하는 사람 수', 'People filing together'), def: X.children, max: 30, avance: true },
  ],
  run: (v) => {
    const last = M.optionDeadline(dateDe(v, 'k'));
    const r = M.afterRenounce({ spouse: v.sp === 1, children: Math.max(1, Math.round(v.children)), grandchildren: v.gc, parents: v.parents, siblings: v.sib }, (v.who - 1) as 0 | 1 | 2);
    const NEXT: Record<M.Rank, [string, string]> = {
      children: ['포기하지 않은 다른 자녀', 'the children who did not renounce'], spouseOnly: ['배우자 혼자 (손자녀에게 넘어가지 않음)', 'the spouse alone (it does not pass to the grandchildren)'],
      grandchildren: ['고인의 손자녀', 'the grandchildren of the deceased'], parents: ['고인의 부모', 'the parents of the deceased'], siblings: ['고인의 형제자매', 'the siblings of the deceased'], cousins: ['고인의 4촌 이내 방계혈족 (조카, 삼촌·고모·이모, 사촌)', 'collateral relatives up to the fourth degree (nephews, uncles, aunts, cousins)'],
    };
    const next = T(l, NEXT[r.rank][0], NEXT[r.rank][1]) + (r.rank === 'children' && r.withSpouse ? T(l, '와 배우자', ' and the spouse') : '');
    return {
      head: [T(l, '상속포기 신고 마지막 날', 'Last day to file the renunciation'), date(last, l)],
      rows: [
        [T(l, '포기한 뒤 재산과 빚을 물려받는 사람', 'Who inherits the assets and debts next'), next],
        [T(l, '신고하는 곳', 'Where to file'), T(l, '고인의 마지막 주소지 가정법원', 'Family court of the deceased’s last address')],
        [T(l, `법원 인지액 (1명당 ${won(P.civil.feePerApplicant, l)})`, `Court stamp (${won(P.civil.feePerApplicant, l)} per person)`), won(M.courtFee(v.n), l)],
        [T(l, '송달료 1회분', 'Service fee per round'), won(P.civil.songdalUnit, l)],
      ],
      alert: r.rank === 'children' || r.rank === 'spouseOnly' ? undefined : T(l, '다음 순위 가족도 자기가 상속인이 된 것을 안 날부터 3개월 안에 포기해야 빚을 넘겨받지 않습니다.', 'The next relatives must also renounce within three months of learning that they became heirs, or they take on the debts.'),
      note: T(l, '마지막 날이 토요일·일요일이거나 날짜가 정해진 공휴일이면 다음 평일로 계산했습니다(설·추석 연휴, 부처님 오신 날, 대체공휴일은 반영하지 않음). 기한 전에 고인의 예금을 쓰거나 재산을 팔면 상속을 받아들인 것으로 봅니다. 송달 횟수는 법원이 정합니다.', 'A deadline falling on a weekend or a fixed-date public holiday is moved to the next working day (lunar and substitute holidays are not counted). Spending the deceased’s savings or selling assets before filing counts as accepting the inheritance. The court sets the number of service rounds.'),
      sources: T(l, '민법 제1000조, 제1003조, 제1019조, 제1026조, 제1041조~제1043조; 가사소송수수료규칙 제3조; 대법원 2023. 3. 23.자 2020그42 전원합의체 결정', 'Civil Act arts. 1000, 1003, 1019, 1026, 1041 to 1043; Rules on Fees for Family Litigation art. 3; Supreme Court en banc order 2020Geu42 of 23 March 2023'),
    };
  },
});
