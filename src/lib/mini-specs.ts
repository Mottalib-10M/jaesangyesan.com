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
/** Étape suivante (2026-11-27) : quoi faire, où, avant quand — uniquement ce que disent les articles lus
 *  (reports/sources/cache-*.txt, rappelés à droite) ; aucune démarche ajoutée. Remplacée par `out.ensuite` quand l'outil
 *  a une réponse propre (impôt à 0 : on ne dit pas s'il faut déclarer, aucune source lue ne le tranche). */
const ENSUITE: Record<string, Record<Lang, string> | { sans: string }> = {
  sangsokse: { // 상증법 §6 ①, §67 ①④, §70 ①
    ko: '돌아가신 분의 주소지를 관할하는 세무서에 신고하고 세금을 냅니다. 마지막 날은 결과의 신고·납부 기한입니다 (돌아가신 분이나 상속인이 외국에 주소를 두었으면 9개월).',
    en: 'File and pay at the tax office for the deceased’s address, by the filing deadline shown (9 months if the deceased or an heir lived abroad).' },
  jeungyeose: { // 상증법 §6 ②, §68 ①, §70 ①
    ko: '받는 사람의 주소지를 관할하는 세무서에 신고하고 세금을 냅니다. 마지막 날은 받은 달의 말일부터 3개월, 결과의 신고·납부 기한입니다.',
    en: 'The recipient files and pays at the tax office for his or her address, within 3 months of the end of the month of the gift (the deadline shown).' },
  'sangsokse-yul': { ko: '공제를 빼고 실제로 낼 세금과 신고 마지막 날은 상속세 계산기에서 나옵니다.', en: 'The tax after deductions and the filing deadline come from the inheritance tax calculator.' },
  'jeungyeose-yul': { ko: '공제를 빼고 실제로 낼 세금과 신고 마지막 날은 증여세 계산기에서 나옵니다.', en: 'The tax after the allowance and the filing deadline come from the gift tax calculator.' },
  chwideukse: { // 지방세법 §20 ①
    ko: '취득한 날부터 60일 안에 신고하고 냅니다. 상속이면 돌아가신 달의 말일부터 6개월, 증여면 받은 달의 말일부터 3개월 안입니다.',
    en: 'File and pay within 60 days of the acquisition; for an inheritance, 6 months from the end of the month of death; for a gift, 3 months from the end of the month of the gift.' },
  jaesanse: { // 지방세법 §115 ①, §116 ①②
    ko: '재산세는 직접 신고하지 않습니다. 시·군·구청이 보내는 고지서로 주택분의 절반은 7월 16~31일, 나머지는 9월 16~30일에 냅니다 (20만 원 이하면 조례에 따라 7월에 한 번에 부과될 수 있습니다).',
    en: 'You do not file property tax: the city or district sends a bill; half the housing tax is paid 16–31 July and the rest 16–30 September (₩200,000 or less may be billed once in July, by local ordinance).' },
  jongbuse: { // 종부세법 §16 ①②③
    ko: '관할 세무서가 고지서를 보내면 12월 1~15일에 냅니다. 고지 대신 직접 신고해 내려면 같은 기간에 관할 세무서에 신고합니다.',
    en: 'The tax office sends a bill, paid 1–15 December. To file yourself instead, file with the tax office in the same period.' },
  'yangdo-sodeukse': { // 소득세법 §105 ①1호
    ko: '판 달의 말일부터 2개월 안에 관할 세무서에 예정신고하고 냅니다.',
    en: 'File a provisional return with your tax office and pay within 2 months of the end of the month of sale.' },
  'jusik-segeum': { // 소득세법 §105 ① (3호다목 제외), §110 ①
    ko: '해외주식 차익은 다음 해 5월 1~31일에 관할 세무서에 확정신고합니다. 대주주가 판 국내 상장주식은 판 반기의 말일부터 2개월 안에 예정신고합니다.',
    en: 'Gains on foreign shares are declared to your tax office from 1 to 31 May of the following year. Listed Korean shares sold by a major shareholder: provisional return within 2 months of the end of the half-year of sale.' },
  'sangsok-pogi': { // 민법 §998, §1019 ①, §1041 ; 가사소송법 §44 6호
    ko: '결과의 마지막 날 전에 돌아가신 분의 주소지(상속 개시지)를 관할하는 가정법원에 상속포기 신고를 합니다. 포기할 사람마다 해야 합니다.',
    en: 'Before the last day shown, file the renunciation with the family court for the deceased’s address (where the succession opens). Each person who renounces files.' },
  'hanjeong-seungin': { // 민법 §1030 ①, §1032 ; 가사소송법 §44 6호
    ko: '결과의 마지막 날 전에 상속재산 목록을 붙여, 돌아가신 분의 주소지를 관할하는 가정법원에 한정승인 신고를 합니다.',
    en: 'Before the last day shown, file the qualified acceptance, with a list of the estate, at the family court for the deceased’s address.' },
  yuryubun: { // 민법 §1115 ①, §1117
    ko: '결과의 기한 전에 증여나 유증을 받은 사람에게 모자란 금액의 지급을 청구합니다.',
    en: 'Before the deadline shown, claim the shortfall from the person who received the gift or bequest.' },
  'hyeobui-ihon': { // 가족관계등록법 §75 ①②③
    ko: '가정법원의 확인을 받은 뒤, 확인서등본을 받은 날부터 3개월 안에 그 등본을 붙여 이혼신고를 해야 하며, 지나면 확인은 효력을 잃습니다.',
    en: 'Once the family court has confirmed the divorce, file the divorce report with the certified copy within 3 months of receiving it, or the confirmation lapses.' },
  'jaesan-bunhal': { // 민법 §839조의2 ①②③
    ko: '먼저 상대방과 나눌 금액을 협의합니다. 협의가 안 되면 이혼한 날부터 2년 안에 가정법원에 재산분할을 청구합니다.',
    en: 'First agree the split with your ex-spouse; failing that, ask the family court within 2 years of the divorce.' },
  yangyukbi: { // 민법 §837 ①②④
    ko: '양육비는 부모가 협의해 정합니다. 협의가 안 되면 가정법원에 청구해 정합니다.',
    en: 'Parents agree the support between them; failing that, the family court decides on request.' },
  wijaryo: { // 민법 §766 ①②, §174
    ko: '결과의 마지막 날이 지나면 청구권이 시효로 사라집니다. 그 전에 소송 등 재판상 청구를 합니다. 지급을 요구(최고)만 했다면 6개월 안에 재판상 청구를 해야 시효가 멈춥니다.',
    en: 'After the last day shown, the claim is time-barred. Bring it to court before then; a mere demand stops the clock only if a court claim follows within 6 months.' },
  gilchatgi: { sans: 'Accueil : le résultat est lui-même l’étape suivante (bouton vers le calculateur du cas).' },
};
/** Sujets décrits (tests/trame-2026-11-26c.test.ts). */
export const KINDS = () => Object.keys(MINIS);

/** Une spec par sujet et langue, toujours le même objet (2026-11-27, défauts 34, 37 : un objet neuf à chaque rendu
 *  relançait l'effet de useMiniEtat). MiniSim la mémoïse aussi : un site qui garde son ancien getSpec reste couvert. */
const DEJA = new Map<string, MiniSpec>();
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = MINIS[kind];
  if (!f) throw new Error(`Mini-simulateur inconnu : ${kind} (créer src/lib/minis/${kind}.ts)`);
  const l: Lang = lang === 'en' ? 'en' : 'ko';
  const k = `${kind}|${l}`;
  if (DEJA.has(k)) return DEJA.get(k)!;
  const spec = f(l);
  const n = SUITE[kind];
  const e = ENSUITE[kind];
  const suiteDe = e && !('sans' in e) ? { ensuite: spec.ensuite ?? { texte: e[l] } } : { sansEnsuite: e?.sans };
  const r: MiniSpec = { ...spec, ...suiteDe, run: (v) => { const o = citationsHorsResultat(spec.run(v)); return n && !o.go && !o.vide ? { ...o, go: [n[l][0], `/${l}/${n[l][1]}/`] } : o; } };
  DEJA.set(k, r);
  return r;
}
