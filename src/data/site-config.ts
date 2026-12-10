/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://jaesangyesan.com";
export const SITE_NAMES: Record<string, string> = {"ko": "재산계산", "en": "Jaesangyesan"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"ko": "ko-KR", "en": "en-KR"};
export const OG_LOCALES: Record<string, string> = {"ko": "ko_KR", "en": "en_GB"};
export const LOCALE_TAG = 'ko-KR';
export const CURRENCY = 'KRW';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
/** Date du dernier changement du contenu, tirée de git au build (scripts/date-maj.mjs, MASTERFACTORY IV.8.2). */
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"ko": "상속세·증여세·양도세·종부세·재산세·취득세와 상속·이혼 기한을 법령 원문으로 계산하는 독립 계산기 발행인", "en": "Publisher of independent calculators for Korean inheritance, gift, capital gains and property taxes, and for inheritance and divorce deadlines, built from the statutes"};
export const AUTHOR_DESC: Record<string, string> = {"ko": "Radif Partners는 국가법령정보센터(law.go.kr)에서 상속세 및 증여세법, 소득세법, 종합부동산세법, 지방세법, 민법의 원문을 직접 읽고, 시행일과 법률 번호를 밝혀 계산기에 옮깁니다. 국회를 통과하지 않은 세법개정안은 결과에 넣지 않고 따로 표시합니다. 세무사·변호사가 아니며 개별 사건을 검토하거나 소개하지 않습니다.", "en": "Radif Partners reads the Inheritance and Gift Tax Act, the Income Tax Act, the Comprehensive Real Estate Holding Tax Act, the Local Tax Act and the Civil Act on Korea's National Law Information Center (law.go.kr), notes each version's effective date and act number, and turns them into calculators. Tax bills not yet passed by the National Assembly never enter a result; they are shown apart. We are not tax accountants or lawyers, review no individual case and refer no one."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"ko": ["상속세 공제와 세율", "증여재산공제와 10년 합산", "1세대 1주택 양도소득세 비과세와 장기보유특별공제", "종합부동산세와 재산세", "주택 취득세와 생애최초 감면", "상속포기·한정승인 기한", "유류분과 재산분할", "협의이혼 숙려기간"], "en": ["Korean inheritance tax deductions and rates", "Korean gift tax exemptions and the 10-year rule", "Capital gains tax on a single home in Korea", "Comprehensive real estate holding tax and property tax in Korea", "Home acquisition tax in Korea", "Renouncing or accepting an inheritance in Korea", "Forced heirship (yuryubun) and divorce property division in Korea", "Uncontested divorce procedure in Korea"]};
export const CONTACT_EMAIL = "contact@jaesangyesan.com";
export const THEME_COLOR = '#A61C2E';
export const LOGO_SYMBOL = '재';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-774ZFJKQ6D';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwxhwser1';
export const INDEXNOW_KEY = 'a347f49627f0d129cce19bb89988541f';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "프랑스 / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
