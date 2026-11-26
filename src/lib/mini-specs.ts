/**
 * Registre des mini-simulateurs (RECETTE §9.3) : un fichier par sujet dans `lib/minis/<kind>.ts`,
 * chargé ici automatiquement. Chaque fichier exporte `default` : (lang) => MiniSpec, et appelle le
 * moteur du site (lib/engine), jamais un second calcul.
 */
import type { MiniSpec } from './mini-types';
import { citationsHorsResultat } from './minis/_loi';
export type Lang = 'ko' | 'en';
type Factory = (l: Lang) => MiniSpec;
const mods = import.meta.glob<{ default: Factory }>(['./minis/*.ts', '!./minis/_*.ts'], { eager: true });
export const MINIS: Record<string, Factory> = Object.fromEntries(
  Object.entries(mods).map(([f, m]) => [f.split('/').pop()!.replace(/\.ts$/, ''), m.default]),
);
/** Étape suivante sous le résultat (relecture 2026-11-26) : [libellé, slug] par langue ; chemins en dur (pas de routeur côté client), vérifiés par check-liens. */
const SUITE: Record<string, Record<Lang, [string, string]>> = {
  sangsokse: { ko: ['빚이 더 많다면: 상속포기 기한 보기', 'sangsok-pogi'], en: ['More debts than assets? See the renunciation deadline', 'renounce-inheritance'] },
  'sangsokse-yul': { ko: ['공제까지 넣어 상속세 계산하기', 'sangsokse'], en: ['Work out the tax with deductions', 'inheritance-tax'] },
  jeungyeose: { ko: ['나눠 주면 얼마나 줄어드는지 보기', 'jeungyeose-yul'], en: ['See what splitting the gift saves', 'gift-tax-rates'] },
  'jeungyeose-yul': { ko: ['공제와 신고기한까지 계산하기', 'jeungyeose'], en: ['Work out deductions and the filing date', 'gift-tax'] },
  chwideukse: { ko: ['산 뒤 해마다 내는 재산세 보기', 'jaesanse'], en: ['See the yearly property tax after buying', 'property-tax'] },
  jaesanse: { ko: ['12월 종합부동산세도 내는지 보기', 'jongbuse'], en: ['Check whether holding tax is due in December', 'holding-tax'] },
  jongbuse: { ko: ['7월·9월 재산세 계산하기', 'jaesanse'], en: ['Work out the July and September property tax', 'property-tax'] },
  'yangdo-sodeukse': { ko: ['새 집을 살 때 내는 취득세 보기', 'chwideukse'], en: ['See the acquisition tax on the next home', 'acquisition-tax'] },
  'jusik-segeum': { ko: ['주식을 자녀에게 줄 때: 증여세 계산하기', 'jeungyeose'], en: ['Giving shares to a child? Work out gift tax', 'gift-tax'] },
  'sangsok-pogi': { ko: ['재산도 있다면: 한정승인 절차 보기', 'hanjeong-seungin'], en: ['Some assets too? See qualified acceptance', 'qualified-acceptance'] },
  'hanjeong-seungin': { ko: ['아예 받지 않으려면: 상속포기 보기', 'sangsok-pogi'], en: ['Prefer to refuse it all? See renunciation', 'renounce-inheritance'] },
  yuryubun: { ko: ['받은 재산에 붙는 상속세 계산하기', 'sangsokse'], en: ['Work out inheritance tax on what you receive', 'inheritance-tax'] },
  'hyeobui-ihon': { ko: ['나눌 재산 계산하기', 'jaesan-bunhal'], en: ['Work out the property division', 'property-division'] },
  'jaesan-bunhal': { ko: ['아이가 있다면: 양육비 계산하기', 'yangyukbi'], en: ['Children? Work out child support', 'child-support'] },
  yangyukbi: { ko: ['협의이혼 날짜 계산하기', 'hyeobui-ihon'], en: ['Work out the divorce dates', 'uncontested-divorce'] },
  wijaryo: { ko: ['재산분할 금액 계산하기', 'jaesan-bunhal'], en: ['Work out the property division', 'property-division'] },
};
/** Sujets décrits (tests/trame-2026-11-26c.test.ts). */
export const KINDS = () => Object.keys(MINIS);

export function getSpec(kind: string, lang: string): MiniSpec {
  const f = MINIS[kind];
  if (!f) throw new Error(`Mini-simulateur inconnu : ${kind} (créer src/lib/minis/${kind}.ts)`);
  const l: Lang = lang === 'en' ? 'en' : 'ko';
  const spec = f(l);
  const n = SUITE[kind];
  return { ...spec, run: (v) => { const o = citationsHorsResultat(spec.run(v)); return n && !o.go && !o.vide ? { ...o, go: [n[l][0], `/${l}/${n[l][1]}/`] } : o; } };
}
