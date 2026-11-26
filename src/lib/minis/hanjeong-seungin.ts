import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, won, date, opts, champsDate, dateDe, X, type L } from './_kit';

/** 한정승인 : 신고 기한 (3개월, 특별한정승인), 수리 뒤 공고 5일, 채권 신고기간 2개월. */
export default (l: L): MiniSpec => ({
  title: T(l, '한정승인 기한·절차 날짜 계산기', 'Qualified acceptance: deadline and next dates'),
  cta: '',
  exemple: (v) => T(l, `예: ${date(dateDe(v, 'k'), l)}에 사망 사실을 알고, ${date(dateDe(v, 's'), l)}에 법원 결정문을 받은 상속인`, `Example for an heir who learned of the death on ${date(dateDe(v, 'k'), l)} and received the court’s decision on ${date(dateDe(v, 's'), l)}`),
  inputs: [
    { id: 'mode', label: T(l, '어느 경우인가요?', 'Which case?'), def: 0, choisir: T(l, '해당하는 경우를 고르세요', 'Choose your case'), options: opts(l, [['사망 사실을 안 지 3개월이 안 됐다', 'Less than 3 months since I learned of the death'], ['3개월이 지난 뒤에야 빚이 더 많다는 것을 알았다', 'I found out after 3 months that debts exceed assets']]) },
    ...champsDate(l, 'k', T(l, '안 날 (사망 사실 또는 빚이 더 많다는 사실)', 'Day you learned (of the death, or of the excess debt)')),
    ...champsDate(l, 's', T(l, '법원 결정문(심판서)을 받은 날', 'Day you received the court’s decision'), T(l, '아직 안 받았으면 예상 날짜를 넣으세요', 'If not yet received, enter an expected date'), [X.y, 11, 10]),
    { id: 'n', label: T(l, '함께 신고하는 사람 수', 'People filing together'), def: 3, max: 30, avance: true },
  ],
  run: (v) => {
    const last = M.optionDeadline(dateDe(v, 'k'));
    const s = M.limitedSteps(dateDe(v, 's'));
    return {
      head: [T(l, '한정승인 신고 마지막 날', 'Last day to file the qualified acceptance'), date(last, l)],
      rows: [
        [T(l, '신고할 때 붙이는 서류', 'Attached to the filing'), T(l, '상속재산 목록 (재산과 빚 모두)', 'An inventory of the estate (assets and debts)')],
        [T(l, `결정문 받은 뒤 채권자에게 공고할 기한 (${P.civil.noticeDays}일 안)`, `Notice to creditors after the decision (within ${P.civil.noticeDays} days)`), date(s.notice, l)],
        [T(l, `채권 신고를 받는 기간 끝 (공고 후 ${P.civil.claimMonths}개월 이상)`, `End of the claims period (at least ${P.civil.claimMonths} months after the notice)`), T(l, `빨라도 ${date(s.claimsEnd, l)}`, `${date(s.claimsEnd, l)} at the earliest`)],
        [T(l, `법원 인지액 (1명당 ${won(P.civil.feePerApplicant, l)})`, `Court stamp (${won(P.civil.feePerApplicant, l)} per person)`), won(M.courtFee(v.n), l)],
      ],
      alert: v.mode === 2 ? T(l, '특별한정승인: 빚이 재산보다 많다는 것을 큰 잘못 없이 몰랐다는 점을 법원에 설명해야 합니다. 이미 처분한 재산이 있으면 그 목록과 금액도 냅니다.', 'Special qualified acceptance: you must show the court that you did not know, without gross negligence, that debts exceeded assets. List any asset already disposed of, with its value.') : undefined,
      note: T(l, '마지막 날이 토요일·일요일이거나 날짜가 정해진 공휴일이면 다음 평일로 계산했습니다(설·추석 연휴, 부처님 오신 날, 대체공휴일은 반영하지 않음). 채권 신고기간이 끝난 뒤, 물려받은 재산 범위 안에서 채권자들에게 비율대로 갚습니다. 신문 공고 비용은 따로 듭니다.', 'A deadline falling on a weekend or a fixed-date public holiday is moved to the next working day (lunar and substitute holidays are not counted). After the claims period you pay creditors pro rata, only out of the inherited assets. The newspaper notice is an extra cost.'),
      sources: T(l, '민법 제1019조, 제1028조, 제1030조, 제1032조, 제1034조; 가사소송수수료규칙 제3조', 'Civil Act arts. 1019, 1028, 1030, 1032, 1034; Rules on Fees for Family Litigation art. 3'),
    };
  },
});
