import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, num, date, U, X, champsDate, dateDe, BIG, type L } from './_kit';

/** 재산분할 : (부부 공동재산 − 공동 빚) × 내 기여도, 청구 기한 2년. 법에 정해진 비율은 없음. */
export default (l: L): MiniSpec => ({
  title: T(l, '재산분할 계산기', 'Divorce property division calculator'),
  cta: '',
  exemple: (v) => T(l, `예: 혼인 중 모은 재산 ${man(v.bunhalAssets, l)}, 빚 ${man(v.debts, l)}, 기여도 ${num(v.pct, l)}%로 보는 부부`, `Example for a couple with ${man(v.bunhalAssets, l)} built up during the marriage, ${man(v.debts, l)} of debt and a ${num(v.pct, l)}% contribution`),
  inputs: [
    { id: 'bunhalAssets', label: T(l, '혼인 중 함께 모은 재산 (두 사람 명의 합계)', 'Assets built up during the marriage (both names)'), def: X.bunhalAssets, unit: U(l), max: BIG, help: T(l, '집, 전세보증금, 예금, 퇴직금·연금 예상액 포함', 'Home, deposit, savings, expected severance and pension') },
    { id: 'debts', label: T(l, '함께 진 빚 (주택담보대출 등)', 'Joint debts (mortgage and the like)'), def: X.bunhalDebts, unit: U(l), max: BIG },
    { id: 'pct', label: T(l, '내 기여도', 'My contribution'), def: 50, unit: '%', max: 100, help: T(l, '법에 정해진 비율은 없고 법원이 사정을 보고 정합니다', 'No statutory rate: the court decides on the facts') },
    ...champsDate(l, 'd', T(l, '이혼한 날 (신고일 또는 판결 확정일)', 'Date of the divorce (report or final judgment)')).map((c) => ({ ...c, avance: true })),
  ],
  run: (v) => {
    const net = Math.max(0, v.bunhalAssets - v.debts);
    const mine = M.division(v.bunhalAssets, v.debts, v.pct);
    return {
      head: [T(l, `내 몫 (기여도 ${num(v.pct, l)}%일 때)`, `My share (at a ${num(v.pct, l)}% contribution)`), man(mine, l)],
      rows: [
        [T(l, '나눌 재산 (재산 − 빚)', 'Net assets to divide'), man(net, l)],
        [T(l, '상대방 몫', 'The other spouse’s share'), man(net - mine, l)],
        [T(l, `청구할 수 있는 마지막 날 (이혼 후 ${P.civil.divisionYears}년)`, `Last day to claim (${P.civil.divisionYears} years after the divorce)`), date(M.divisionDeadline(dateDe(v, 'd')), l)],
      ],
      note: T(l, '참고용 계산입니다. 결혼 전부터 가진 재산과 상속·증여로 받은 재산은 원칙적으로 빼지만, 상대방이 유지·증가에 기여했다면 포함될 수 있습니다. 위자료는 재산분할과 따로 정합니다.', 'For guidance only. Assets owned before the marriage, inherited or received as gifts are excluded in principle, unless the other spouse helped keep or grow them. Damages for the divorce are decided separately.'),
      sources: T(l, '민법 제839조의2, 제843조', 'Civil Act arts. 839-2 and 843'),
    };
  },
});
