import { P } from '../engine/params';
import * as M from '../engine/index';
import type { MiniSpec } from '../mini-types';
import { T, man, won, pct, num, U, X, type L } from './_kit';

/** 양육비 : 2021년 양육비산정기준표의 평균양육비 × 비양육자의 소득 비율. */
export default (l: L): MiniSpec => ({
  title: T(l, '양육비 계산기 (양육비산정기준표)', 'Child support calculator (court table)'),
  cta: '',
  exemple: (v) => T(l, `예: 월 소득 ${man(v.a, l)}인 양육자와 ${man(v.b, l)}인 비양육자, 만 ${num(v.age, l)}세 자녀 ${num(v.n, l)}명`, `Example for a custodial parent earning ${man(v.a, l)} a month, the other parent ${man(v.b, l)}, ${num(v.n, l)} child aged ${num(v.age, l)}`),
  inputs: [
    { id: 'b', label: T(l, '아이를 키우지 않는 부모의 월 소득 (세전)', 'Monthly income of the parent not raising the child (gross)'), def: X.salaire, unit: U(l), max: 1e9 },
    { id: 'a', label: T(l, '아이를 키우는 부모의 월 소득 (세전)', 'Monthly income of the parent raising the child (gross)'), def: X.salaire2, unit: U(l), max: 1e9 },
    { id: 'age', label: T(l, '자녀 나이 (만)', 'Child’s age'), def: X.childAge, max: 18 },
    { id: 'n', label: T(l, '같은 나이대 자녀 수', 'Children in that age band'), def: 1, max: 10 },
  ],
  run: (v) => {
    const r = M.childSupport(v.a, v.b, v.age, v.n);
    return {
      head: [T(l, '비양육자가 낼 월 양육비 (기준표)', 'Monthly support from the non-custodial parent (table)'), man(r.monthly, l)],
      rows: [
        [T(l, '부모 합산 소득', 'Parents’ combined income'), man(r.total, l)],
        [T(l, '표준양육비 (자녀 1명, 기준표 평균)', 'Standard cost per child (table average)'), won(r.avg, l)],
        [T(l, '비양육자 분담 비율 (소득 비율)', 'Non-custodial parent’s share (by income)'), pct(r.share, l, 1)],
        [T(l, '자녀 1명당 금액', 'Amount per child'), won(Math.round(r.perChild), l)],
      ],
      note: T(l, `참고용 추정입니다. 서울가정법원 ${P.yangyuk.version}년 양육비산정기준표는 자녀 2명인 4인 가구의 자녀 1명당 평균 금액이며, 법원은 자녀 수, 거주 지역, 치료비·교육비, 부모의 재산을 보고 더하거나 줄입니다. 법적 구속력은 없습니다.`, `An estimate. The Seoul Family Court ${P.yangyuk.version} table gives the average per child for a four-person household with two children; courts adjust for the number of children, where they live, medical or education costs and the parents’ assets. It is not binding.`),
      sources: T(l, '민법 제837조; 서울가정법원 2021년 양육비산정기준표 (양육비이행관리원 양육비 계산기에서 확인)', 'Civil Act art. 837; Seoul Family Court 2021 child support table (as applied by the Child Support Agency calculator)'),
    };
  },
});
