/** Dates en AAAA-MM-JJ, calcul en UTC (aucun fuseau). 민법 제157조 (초일불산입), 제160조 (월·년은 역에 의하여 계산), 제161조 (말일이 토요일·공휴일이면 다음 날). */
const iso = (d: Date) => d.toISOString().slice(0, 10);
export const mkDate = (y: number, m: number, d: number): string => {
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return iso(new Date(Date.UTC(y, m - 1, Math.min(Math.max(1, d), last))));
};
export const addDays = (s: string, n: number): string => { const d = new Date(`${s}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
/** Même quantième n mois plus tard ; s'il n'existe pas, dernier jour du mois (제160조 ③). Délai compté du lendemain : il expire ce jour-là. */
export const addMonths = (s: string, n: number): string => {
  const [y, m, d] = s.split('-').map(Number);
  const t = m - 1 + n;
  return mkDate(y + Math.floor(t / 12), ((t % 12) + 12) % 12 + 1, d);
};
export const addYears = (s: string, n: number): string => addMonths(s, 12 * n);
/** Jours fériés à date fixe (관공서의 공휴일에 관한 규정 제2조, 국경일에 관한 법률 제2조 ; lus sur law.go.kr le 2026-11-26). */
const FERIES = ['01-01', '03-01', '05-01', '05-05', '06-06', '07-17', '08-15', '10-03', '10-09', '12-25'];
/** Samedi, dimanche ou férié à date fixe → jour ouvrable suivant (제161조).
 *  shortcut: 설·추석·부처님 오신 날 (lunaires), 대체공휴일 et jours d'élection non gérés ; à ajouter avec un calendrier annuel si un outil doit garantir le jour exact du greffe. */
export const rollWeekend = (s: string): string => {
  let d = s;
  while ([0, 6].includes(new Date(`${d}T00:00:00Z`).getUTCDay()) || FERIES.includes(d.slice(5))) d = addDays(d, 1);
  return d;
};
/** Dernier jour du mois de `s`, plus n mois (상증법 제67조·제68조 : « 말일부터 n개월 이내 »). */
export const endOfMonthPlus = (s: string, n: number): string => {
  const [y, m] = s.split('-').map(Number);
  const t = m - 1 + n;
  return iso(new Date(Date.UTC(y + Math.floor(t / 12), (t % 12) + 1, 0)));
};
export const daysBetween = (a: string, b: string): number => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
