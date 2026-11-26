import { describe, it, expect } from 'vitest';
import * as M from './index';
import { P } from './params';
const E = 1e8, W = 1e4;
describe('dates (민법 제157조·제160조·제161조)', () => {
  it('mois, fin de mois, week-end', () => {
    expect(M.addMonths('2026-09-15', 3)).toBe('2026-12-15');
    expect(M.addMonths('2026-11-30', 3)).toBe('2027-02-28');
    expect(M.endOfMonthPlus('2026-09-15', 6)).toBe('2027-03-31');
    expect(M.endOfMonthPlus('2026-11-26', 3)).toBe('2027-02-28');
    expect(M.optionDeadline('2026-09-15')).toBe('2026-12-15');
    expect(M.optionDeadline('2026-09-12')).toBe('2026-12-14'); // 12 décembre 2026 = samedi
    expect(M.optionDeadline('2026-10-01')).toBe('2027-01-04'); // 1er janvier férié (vendredi), puis week-end
    expect(M.optionDeadline('2026-11-30')).toBe('2027-03-02'); // 28 février dimanche, 1er mars férié
    expect(M.limitedSteps('2026-12-01')).toEqual({ notice: '2026-12-06', claimsEnd: '2027-02-06' });
    expect(M.agreedDivorce('2026-09-15', true)).toEqual({ confirm: '2026-12-16', reportBy: '2027-03-16' });
    expect(M.agreedDivorce('2026-09-15', false).confirm).toBe('2026-10-16');
  });
});
describe('상속세·증여세 (상증법 제26조)', () => {
  it('barème aux bornes', () => {
    expect(M.sjTax(1 * E)).toBeCloseTo(1000 * W); expect(M.sjTax(5 * E)).toBeCloseTo(9000 * W);
    expect(M.sjTax(10 * E)).toBeCloseTo(2.4 * E); expect(M.sjTax(30 * E)).toBeCloseTo(10.4 * E); expect(M.sjTax(40 * E)).toBeCloseTo(15.4 * E);
    expect(M.marginal(7 * E, P.sj.bareme).deduct).toBeCloseTo(6000 * W);
  });
  it('famille d’exemple : 15억, 금융 3억, 빚 1억, 배우자 6억, 자녀 2명', () => {
    const r = M.inheritance({ assets: 15 * E, fin: 3 * E, debts: 1 * E, funeral: 0, spouse: true, spouseGets: 6 * E, children: 2 });
    expect(r.funeral).toBe(500 * W); expect(r.value).toBeCloseTo(13.95 * E); expect(r.lump).toBe(5 * E); expect(r.spouse).toBeCloseTo(6 * E);
    expect(r.fin).toBeCloseTo(6000 * W); expect(r.base).toBeCloseTo(2.35 * E); expect(r.tax).toBeCloseTo(3700 * W); expect(r.due).toBeCloseTo(3589 * W);
  });
  it('공제 : 배우자 최소 5억, 한도 30억, 단독상속, 금융재산', () => {
    expect(M.inheritance({ assets: 8 * E, fin: 0, debts: 0, funeral: 0, spouse: true, spouseGets: 0, children: 1 }).spouse).toBe(5 * E);
    expect(M.inheritance({ assets: 200 * E, fin: 0, debts: 0, funeral: 0, spouse: true, spouseGets: 100 * E, children: 1 }).spouse).toBe(30 * E);
    expect(M.inheritance({ assets: 10 * E, fin: 0, debts: 0, funeral: 0, spouse: true, spouseGets: 10 * E, children: 0 }).lump).toBe(2 * E);
    expect(M.inheritance({ assets: 10 * E, fin: 1500 * W, debts: 0, funeral: 2000 * W, bongan: 900 * W, spouse: false, spouseGets: 0, children: 1 }).fin).toBe(1500 * W);
    expect(M.inheritance({ assets: 10 * E, fin: 20 * E, debts: 0, funeral: 0, spouse: false, spouseGets: 0, children: 1 }).fin).toBe(2 * E);
    expect(M.inheritance({ assets: 10 * E, fin: 0, debts: 0, funeral: 2000 * W, bongan: 900 * W, spouse: false, spouseGets: 0, children: 1 }).funeral).toBe(1500 * W);
    expect(M.inheritance({ assets: 4 * E, fin: 0, debts: 0, funeral: 0, spouse: false, spouseGets: 0, children: 1 }).due).toBe(0);
  });
  it('증여세 : 공제, 10년 합산, 혼인공제, 할증', () => {
    const g = M.gift({ rel: 'ascAdult', amount: 1.5 * E });
    expect(g.base).toBe(1 * E); expect(g.tax).toBeCloseTo(1000 * W); expect(g.due).toBeCloseTo(970 * W);
    expect(M.gift({ rel: 'spouse', amount: 6 * E }).due).toBe(0);
    expect(M.gift({ rel: 'ascAdult', amount: 1.5 * E, marriage: 1 * E }).due).toBe(0);
    expect(M.gift({ rel: 'ascMinor', amount: 2000 * W }).due).toBe(0);
    const again = M.gift({ rel: 'ascAdult', amount: 1 * E, prior: 5000 * W });   // 5 000만 déjà donnés : la 공제 est consommée
    expect(again.tax).toBeCloseTo(1000 * W);
    expect(M.gift({ rel: 'ascAdult', amount: 1.5 * E, skip: true }).tax).toBeCloseTo(1300 * W);
    const s = M.giftSplit(3 * E, 2, 'ascAdult');
    expect(s.one.tax).toBeCloseTo(4000 * W); expect(s.each.tax).toBeCloseTo(1000 * W); expect(s.years).toBe(10); expect(s.saving).toBeCloseTo(0.97 * 2000 * W);
  });
});
describe('logement', () => {
  it('양도세 : 비과세, 고가주택, 장특공, 단기, 중과', () => {
    expect(M.cgt({ buy: 7 * E, sell: 12 * E, holdY: 5, liveY: 5, homes: 1 }).total).toBe(0);
    const r = M.cgt({ buy: 7 * E, sell: 13 * E, holdY: 10, liveY: 10, homes: 1 });
    expect(r.taxableGain).toBeCloseTo(6 * E / 13); expect(r.ltRate).toBeCloseTo(0.8); expect(r.base).toBeCloseTo(6 * E / 13 * 0.2 - 250 * W);
    expect(r.tax).toBeCloseTo(r.base * 0.06);
    expect(M.cgt({ buy: 5 * E, sell: 6 * E, holdY: 15, liveY: 0, homes: 2 }).ltRate).toBeCloseTo(0.30);
    expect(M.cgt({ buy: 5 * E, sell: 6 * E, holdY: 3, liveY: 2, homes: 1 }).exempt).toBe(true);
    expect(M.cgt({ buy: 5 * E, sell: 6 * E, holdY: 3, liveY: 1, homes: 1, needLive: true }).exempt).toBe(false);
    expect(M.cgt({ buy: 5 * E, sell: 6 * E, holdY: 3, liveY: 1, homes: 1, needLive: true }).ltRate).toBeCloseTo(0.06);
    expect(M.cgt({ buy: 5 * E, sell: 6 * E, holdY: 3, liveY: 2, homes: 1, needLive: true }).exempt).toBe(true);
    const court = M.cgt({ buy: 5 * E, sell: 6 * E, holdY: 0.5, liveY: 0, homes: 1 });
    expect(court.tax).toBeCloseTo((1 * E - 250 * W) * 0.7);
    const lourd = M.cgt({ buy: 5 * E, sell: 6 * E, holdY: 5, liveY: 0, homes: 3, adj: true });
    expect(lourd.ltRate).toBe(0); expect(lourd.tax).toBeCloseTo(M.progressive(1 * E - 250 * W, P.cgt.bareme, 0.3));
    expect(M.progressive(1400 * W, P.cgt.bareme)).toBeCloseTo(84 * W); expect(M.progressive(5000 * W, P.cgt.bareme)).toBeCloseTo(624 * W);
  });
  it('재산세 : 특례세율, 공정시장가액비율, 납기', () => {
    const a = M.jaesanse(9 * E, true);
    expect(a.ratio).toBe(0.45); expect(a.tax).toBeCloseTo(78.75 * W); expect(a.edu).toBeCloseTo(15.75 * W); expect(a.city).toBeCloseTo(56.7 * W);
    const b = M.jaesanse(9 * E, false);
    expect(b.base).toBe(5.4 * E); expect(b.tax).toBeCloseTo(57 * W + 2.4 * E * 0.004);
    expect(M.jaesanse(1 * E, true).september).toBe(0);
    expect(M.jaesanse(3 * E, true).ratio).toBe(0.43); expect(M.jaesanse(10 * E, true).special).toBe(false);
  });
  it('종부세 : 공제 12억 / 9억, 세액공제 한도 80 %', () => {
    const r = M.jongbuse({ gongsi: 20 * E, one: true, homes: 1 });
    expect(r.base).toBeCloseTo(4.8 * E); expect(r.gross).toBeCloseTo(276 * W); expect(r.offset).toBeGreaterThan(0); expect(r.offset).toBeLessThan(r.gross);
    expect(M.jongbuse({ gongsi: 12 * E, one: true, homes: 1 }).total).toBe(0);
    expect(M.jongbuse({ gongsi: 9 * E, one: false, homes: 2 }).total).toBe(0);
    expect(M.jongbuse({ gongsi: 20 * E, one: true, homes: 1, age: 72, holdY: 16 }).creditRate).toBe(0.8);
    expect(M.jongbuse({ gongsi: 20 * E, one: false, homes: 2, age: 72, holdY: 16 }).creditRate).toBe(0);
  });
  it('취득세 : 1 % → 3 %, 중과, 생애최초', () => {
    expect(M.acquisition({ price: 6 * E, homesAfter: 1 }).rate).toBe(0.01);
    expect(M.acquisition({ price: 7.5 * E, homesAfter: 1 }).rate).toBeCloseTo(0.02);
    expect(M.acquisition({ price: 7 * E, homesAfter: 1 }).rate).toBe(0.0167);
    expect(M.acquisition({ price: 10 * E, homesAfter: 1 }).rate).toBe(0.03);
    const h = M.acquisition({ price: 10 * E, homesAfter: 2, adj: true, over85: true });
    expect(h.rate).toBe(0.08); expect(h.edu).toBeCloseTo(400 * W); expect(h.rural).toBeCloseTo(600 * W);
    expect(M.acquisition({ price: 10 * E, homesAfter: 2 }).rate).toBe(0.03);
    expect(M.acquisition({ price: 10 * E, homesAfter: 3 }).rate).toBe(0.08);
    expect(M.acquisition({ price: 10 * E, homesAfter: 3, adj: true }).rate).toBe(0.12);
    expect(M.acquisition({ price: 10 * E, homesAfter: 4 }).rate).toBe(0.12);
    const f = M.acquisition({ price: 5 * E, homesAfter: 1, first: true });
    expect(f.relief).toBe(200 * W); expect(f.tax - f.relief).toBeCloseTo(300 * W); expect(f.edu).toBeCloseTo(50 * W);
    expect(M.acquisition({ price: 1.5 * E, homesAfter: 1, first: true }).relief).toBeCloseTo(150 * W);
  });
  it('주식', () => {
    const s = M.stock({ foreign: 1000 * W, major: 0, kospi: 1 * E, kosdaq: 1 * E, dividends: 100 * W });
    expect(s.gainsTax).toBeCloseTo(750 * W * 0.22); expect(s.trade).toBeCloseTo(40 * W); expect(s.div).toBeCloseTo(15.4 * W); expect(s.global).toBe(false);
    expect(M.stock({ foreign: 0, major: 4 * E + 250 * W, kospi: 0, kosdaq: 0, dividends: 0 }).mTax).toBeCloseTo(6000 * W + 2500 * W);
  });
});
describe('famille (민법)', () => {
  it('상속 순위 après 포기', () => {
    const f = { spouse: true, children: 2, grandchildren: 1, parents: 1, siblings: 2 };
    expect(M.afterRenounce(f, 0).rank).toBe('children');
    expect(M.afterRenounce(f, 1).rank).toBe('spouseOnly');
    expect(M.afterRenounce(f, 2).rank).toBe('grandchildren');
    expect(M.afterRenounce({ ...f, grandchildren: 0 }, 2).rank).toBe('parents');
    expect(M.afterRenounce({ ...f, grandchildren: 0, parents: 0 }, 2).rank).toBe('siblings');
    expect(M.afterRenounce({ spouse: false, children: 1, grandchildren: 0, parents: 0, siblings: 0 }, 0).rank).toBe('cousins');
    expect(M.courtFee(3)).toBe(15000);
  });
  it('유류분 : 자녀 1/2, 존속 1/3', () => {
    const r = M.forcedShare({ estate: 15 * E, gifts: 0, debts: 1 * E, me: 'child', spouse: true, children: 2, parents: 0, received: 0 });
    expect(r.share).toBeCloseTo(2 / 7); expect(r.forced).toBeCloseTo(2 * E);
    expect(M.forcedShare({ estate: 6 * E, gifts: 0, debts: 0, me: 'parent', spouse: false, children: 0, parents: 2, received: 0 }).forced).toBeCloseTo(1 * E);
    expect(M.forcedShare({ estate: 7 * E, gifts: 0, debts: 0, me: 'spouse', spouse: true, children: 2, parents: 0, received: 2 * E }).shortfall).toBe(0);
    expect(M.forcedDeadlines('2026-10-01', '2026-09-15')).toEqual({ known: '2027-10-01', max: '2036-09-15' });
  });
  it('이혼 : 재산분할, 위자료 시효, 양육비', () => {
    expect(M.division(10 * E, 2 * E, 40)).toBeCloseTo(3.2 * E); expect(M.divisionDeadline('2026-09-15')).toBe('2028-09-15');
    expect(M.tortDeadlines('2026-09-15', '2020-01-10').last).toBe('2029-09-15'); expect(M.tortDeadlines('2026-09-15', '2017-01-10').last).toBe('2027-01-10');
    const y = M.childSupport(2500000, 4000000, 8, 1);
    expect(y.avg).toBe(1479000); expect(y.monthly).toBeCloseTo(1479000 * 4 / 6.5);
    expect(M.childSupport(0, 1990000, 0).avg).toBe(621000); expect(M.childSupport(1000000, 1000000, 2).avg).toBe(752000);
    expect(M.childSupport(6000000, 6000000, 18).avg).toBe(2883000); expect(M.childSupport(6000000, 5990000, 15).avg).toBe(2540000);
  });
});
